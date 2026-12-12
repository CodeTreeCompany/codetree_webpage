# Etapa 1: Build de Astro
FROM node:24-alpine AS builder

WORKDIR /app

ENV ASTRO_TELEMETRY_DISABLED=1

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias con npm
RUN npm install

# Copiar código fuente
COPY . .

# Revisar tipos y construir el sitio
RUN npm run build

# Etapa 2: Producción con nginx
FROM nginx:alpine

# Copiar configuración de nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar archivos construidos
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
