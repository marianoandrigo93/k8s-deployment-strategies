FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
# Evita fallo si no existen dependencias
RUN npm install || true

COPY . .

EXPOSE 3000
CMD ["node", "server.js"]
