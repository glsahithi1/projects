# quizapp/Dockerfile - build static assets and serve via nginx
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
# Install dev deps for build
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
# optional: copy a custom nginx.conf if you need client-side routing
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
