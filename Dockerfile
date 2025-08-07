FROM node:24-alpine3.21 AS build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# Explicit build with error handling
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]