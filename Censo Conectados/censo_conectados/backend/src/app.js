import cors from 'cors';
import express from 'express';
import membrosRoutes from './routes/membrosRoutes.js';
import { erroMiddleware } from './middlewares/erroMiddleware.js';


const app = express(); // Cria uma instância do aplicativo Express

// Configurações de middleware
app.use(cors()); // Habilita o CORS para permitir requisições de diferentes origens
app.use(express.json()); // Permite que o aplicativo processe requisições com corpo em JSON

// Rota de teste para verificar se o servidor está funcionando
app.get('/', (req, res) => {
    res.status(200).json(
        {"message": "Servidor rodando com sucesso"}
    ); 
});

app.use('/membros', membrosRoutes); // Define a rota '/membros' e associa ao módulo de rotas de membros

//Middleware em caso de rota inexistente.
app.use((req, res, next) => {
    const error = new Error(`Rota ${req.method} ${req.originalUrl} não encontrada`);
    error.status = 404;
    next(error);
});

// Middleware de erro para capturar e tratar erros
app.use(erroMiddleware);

export default app;