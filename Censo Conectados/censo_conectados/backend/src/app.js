import express from 'express';
import cors from 'cors';

const app = express(); // Cria uma instância do aplicativo Express

// Configurações de middleware
app.use(cors()); // Habilita o CORS para permitir requisições de diferentes origens
app.use(express.json()); // Permite que o aplicativo processe requisições com corpo em JSON

// Rota de teste para verificar se o servidor está funcionando
app.get('/', (req, res) => {
    res.status(200).json({
        "message": "Servidor rodando com sucesso"
    }); 
});

export default app;