# Builds both sites, then serves them with Nginx.
#   docker compose up --build -d     http://localhost:8090

FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
# The deploy removes old copies of this image on the server by this label.
LABEL site="moatassime-portfolio"
COPY nginx/site.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
