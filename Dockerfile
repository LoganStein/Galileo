# syntax=docker/dockerfile:1

# --- Build stage ---
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies first to take advantage of layer caching.
# (package-lock.json is gitignored, so use `npm install`.)
COPY package.json ./
RUN npm install

# Copy the rest of the source and build the production bundle.
COPY . .
RUN npm run build

# --- Runtime stage ---
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
