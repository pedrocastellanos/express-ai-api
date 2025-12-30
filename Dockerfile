# Utiliza una imagen base oficial de Node.js
FROM node:20-alpine

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos de dependencias
COPY package.json pnpm-lock.yaml ./

# Instala pnpm globalmente
RUN npm install -g pnpm

# Instala las dependencias
RUN pnpm install --frozen-lockfile

# Copia el resto de los archivos del proyecto
COPY . .

# Expone el puerto (ajusta si usas otro)
EXPOSE 3000

# Establece la variable de entorno para producción
ENV NODE_ENV=production

# Comando para iniciar el servidor
CMD ["pnpm", "start"]
