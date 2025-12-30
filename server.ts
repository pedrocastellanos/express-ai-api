import express from 'express';
import type { Application, Request, Response } from 'express';
import { groqService } from './services/groq.ts';
import { cerebrasService } from './services/cerebras.ts';
import type { AIService, ChatMessage } from './types';

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const services: AIService[] = [
    groqService,
    cerebrasService,
];
let currentServiceIndex = 0;

function getNextService() {
    const service = services[currentServiceIndex];
    currentServiceIndex = (currentServiceIndex + 1) % services.length;
    return service;
}

app.get('/', (_req: Request, res: Response) => {
    res.send('Servidor Express funcionando');
});

app.post('/chat', async (req: Request, res: Response) => {
    console.log(req.body)
    const { messages } = req.body as { messages: ChatMessage[] };
    const service = getNextService();
    console.log(`Using ${service?.name} service`);
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    try {
        const stream = await service?.chat(messages);
        if (!stream) throw new Error('No se pudo obtener el stream');
        for await (const chunk of stream) {
            res.write(chunk);
        }
        res.end();
    } catch (err) {
        res.write(`event: error\ndata: ${(err as Error).message}\n\n`);
        res.end();
    }
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
