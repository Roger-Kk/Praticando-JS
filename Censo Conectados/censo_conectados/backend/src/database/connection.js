
import sqlite3 from 'sqlite3';
import { readFile } from 'node:fs/promises';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Localização deste arquivo
const __caminhoArquivo = fileURLToPath(import.meta.url); //import.meta.url é a URL do módulo atual, fileURLToPath converte a URL em um caminho de arquivo
const __diretorio = path.dirname(__caminhoArquivo ); //path.dirname retorna o diretório do caminho do arquivo

// Caminho da pasta e do arquivo do banco
const diretorioBanco = path.resolve(__diretorio, '../../database'); //path.resolve resolve o caminho absoluto da pasta do banco de dados, partindo do diretório atual (__diretorio) e subindo dois níveis (../../database)
const caminhoBanco = path.join(diretorioBanco, 'censo.db');

// Garante que a pasta do banco exista
mkdirSync(diretorioBanco, { recursive: true }); //mkdirSync cria a pasta do banco de dados, se ela não existir. O parâmetro { recursive: true } permite criar diretórios aninhados, caso necessário.

// Cria a conexão com SQLite
export const db = new sqlite3.Database(caminhoBanco); // Cria a conexão com o banco de dados SQLite. Se o arquivo não existir, ele será criado automaticamente.

// Inicializa o banco e cria as tabelas
export async function iniciarBanco() {
    try {
        // Lê o arquivo schema.sql
        const caminhoSchema = path.join(__diretorio, 'schema.sql');
        const schema = await readFile(caminhoSchema, 'utf-8');

        // Executa os comandos SQL
        await new Promise(
            (resolve, reject) => {
            db.exec(schema, (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve();
                }
            });
        });

        console.log('Estrutura do banco verificada!');

        // Conta o número total de membros na tabela "membros"
        const totalMembros = await contarMembros();

        if(totalMembros === 0) {
            // Se não houver membros, insere os dados iniciais
            const caminhoDados = path.join(__diretorio, 'carregarBd.sql');
            const dadosIniciais = await readFile(caminhoDados, 'utf-8');
            await new Promise(
                (resolve, reject) => {
                db.exec(dadosIniciais, (error) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve();
                    }
                });
            });

            console.log('Dados iniciais inseridos no banco de dados!');
        } else {
            console.log(`Banco de dados já contém ${totalMembros} membros. Nenhum dado inicial foi inserido.`);
        }

        console.log('Banco de dados inicializado com sucesso!');

    } catch (error) {
        console.error('Erro ao inicializar o banco:', error);
        throw error;
    }
}

//contarMembros é uma função que retorna uma Promise que resolve com o número total de membros na tabela "membros" do banco de dados. 
// Ela executa uma consulta SQL para contar os registros e lida com erros caso ocorram durante a execução da consulta.
function contarMembros() {
    return new Promise((resolve, reject) => {
        db.get(
            'SELECT COUNT(*) AS total FROM membros',
            (error, resultado) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(resultado.total);
                }
            }
        );
    });
}


