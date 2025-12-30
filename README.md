# Express AI API

Este proyecto es una API construida con Express y TypeScript que permite interactuar con diferentes servicios de inteligencia artificial (por ejemplo, Groq y Cerebras) mediante una única interfaz HTTP. El servidor rota entre los servicios disponibles para cada petición.

Puedes usar estas APIS completamente gratis y sin la necesidad de usar tarjeta de crédito

## Características
- API REST con endpoint `/chat` para enviar mensajes y recibir respuestas de IA.
- Soporte para múltiples servicios de IA.
- Respuestas en formato stream (text/event-stream).
- Configuración de variables de entorno con dotenv.

## Instalación

1. Clona el repositorio o descarga los archivos.
2. Instala las dependencias:
   ```sh
   pnpm install
   ```
3. Crea un archivo `.env` en la raíz con tus variables necesarias (por ejemplo, claves de API).
4. Inicia el servidor:
   ```sh
   pnpm start
   ```
   o
   ```sh
   ts-node server.ts
   ```

## Uso de la API

### Endpoint principal

`POST /chat`

**Body (JSON):**
```json
{
  "messages": [
    {
      "role": "user",
      "content": "Hello, AI service!"
    }
  ]
}
```

**Headers:**
- `Content-Type: application/json`

### Ejemplo de petición con request.http

```
POST http://localhost:3000/chat
Content-Type: application/json

{
  "messages": [
    {
      "role": "user",
      "content": "Hello, AI service!"
    }
  ]
}
```

La respuesta será un stream de texto generado por el servicio de IA seleccionado.

## Despliegue con Docker

1. Construye la imagen:
   ```sh
   docker build -t express-ai-api .
   ```
2. Ejecuta el contenedor:
   ```sh
   docker run -p 3000:3000 --env-file .env express-ai-api
   ```

## Notas
- Asegúrate de tener configuradas las variables de entorno necesarias en `.env`.
- Puedes agregar más servicios de IA editando el archivo `services/` y el arreglo `services` en `server.ts`.
