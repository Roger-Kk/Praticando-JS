import dotenv from 'dotenv';
import app from './app.js';

// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();

const PORT = process.env.PORT || 3000; // Define a porta do servidor, utilizando a variável de ambiente PORT ou o valor padrão 3000

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

