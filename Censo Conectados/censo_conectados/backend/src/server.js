import dotenv from 'dotenv';
import app from './app.js';
import { iniciarBanco } from './database/connection.js';

// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();

const PORT = process.env.PORT || 3000; // Define a porta do servidor, utilizando a variável de ambiente PORT ou o valor padrão 3000

/* Inicialização de servidor sem banco de dados: 
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
*/

//Inicialização de servidor com banco de dados
 async function iniciarServidor() {
    try{
        await iniciarBanco(); // Inicializa o banco de dados antes de iniciar o servidor
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });

    } catch (error) {
        console.error('Erro ao iniciar o servidor:', error);
        process.exit(1);
    }
 }

 iniciarServidor();