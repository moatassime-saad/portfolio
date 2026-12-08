# =============================================================================
# Moatassime sites - Multi-Stage Docker Configuration
# =============================================================================
# One image serves two static sites:
#   - saad.moatassime.com   the portfolio      (dist/saad)
#   - moatassime.com        the entry page     (dist/home)
#
# Stages:
#   - base:         Node.js
#   - dependencies: Install packages with cache
#   - development:  Local dev with hot reload (both Vite servers)
#   - build:        Type check, build and pre-render both sites
#   - production:   Nginx serving the static files
# =============================================================================

# -----------------------------------------------------------------------------
# Base Stage - Node.js
# -----------------------------------------------------------------------------
FROM node:24-alpine AS base

WORKDIR /app

# -----------------------------------------------------------------------------
# Dependencies Stage - Cached package installation
# -----------------------------------------------------------------------------
FROM base AS dependencies

# Copy only package files for better layer caching.
COPY package.json package-lock.json ./

# Install dependencies with a BuildKit cache mount for the npm cache.
RUN --mount=type=cache,id=npm-cache,target=/root/.npm \
  npm ci --no-audit --no-fund

# -----------------------------------------------------------------------------
# Development Stage - Local development with hot reload
# -----------------------------------------------------------------------------
FROM base AS development

# Deliberately NOT copying node_modules or the source. Compose mounts the
# project over /app and a named volume over /app/node_modules, so anything
# baked in here would be hidden. The entrypoint installs into that volume.
COPY docker/dev-entrypoint.sh /usr/local/bin/dev-entrypoint.sh
RUN chmod +x /usr/local/bin/dev-entrypoint.sh

# 5173: the portfolio. 5177: the entry page.
EXPOSE 5173 5177

ENV NODE_ENV=development

CMD ["/usr/local/bin/dev-entrypoint.sh"]

# -----------------------------------------------------------------------------
# Build Stage - Type check, build and pre-render both sites
# -----------------------------------------------------------------------------
FROM base AS build

# Copy dependencies from cache
COPY --from=dependencies /app/node_modules /app/node_modules
COPY . .

# Writes dist/saad and dist/home.
RUN npm run build

# -----------------------------------------------------------------------------
# Production Stage - Nginx serving the static files
# -----------------------------------------------------------------------------
FROM nginx:1.27-alpine AS production

LABEL maintainer="Moatassime Saad"
LABEL org.opencontainers.image.source="https://github.com/moatassime-saad/portfolio"
LABEL org.opencontainers.image.description="saad.moatassime.com and moatassime.com - static sites served by Nginx"

# The image's sample page is not ours to serve.
RUN rm -rf /usr/share/nginx/html/*

COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY docker/nginx/static-site.conf /etc/nginx/snippets/static-site.conf
COPY docker/nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf

COPY --from=build /app/dist/saad /usr/share/nginx/html/saad
COPY --from=build /app/dist/home /usr/share/nginx/html/home

EXPOSE 80

# Health check for container orchestration.
# 127.0.0.1, not localhost: busybox resolves localhost to ::1 first and Nginx
# listens on IPv4 only here.
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1/health || exit 1
