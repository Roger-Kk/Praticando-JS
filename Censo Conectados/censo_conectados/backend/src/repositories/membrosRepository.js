import { db } from '../database/connection.js';

export function listarTodos() {
    return new Promise((resolve, reject) => {
        db.all(
            'SELECT * FROM membros',
            (error, resultado) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(resultado);
                }
            }
        );
    });
}

export function buscarPorId(id) {
    return new Promise((resolve, reject) => {
        db.get(
            'SELECT * FROM membros WHERE id = ?',
            [id],
            (error, resultado) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(resultado);
                }
            }
        );
    });
}


export function buscarPorCpf(cpf) {
    return new Promise((resolve, reject) => {
        db.get(
            'SELECT * FROM membros WHERE cpf = ?',
            [cpf],
            (error, resultado) => {
                if (error) {
                    reject(error);
                } else {
                    console.log(`Resultado da busca por CPF ${cpf}:`, resultado);
                    resolve(resultado);
                }
            }
        );
    });
}

export function criar(dadosMembro) {
    return new Promise((resolve, reject) => {
        db.run(
            `INSERT INTO membros (
                nome,
                cpf,
                data_nascimento,
                sexo,
                estado_civil,
                rua,
                numero,
                bairro,
                tempo_igreja,
                participa_celula,
                moradores_residencia,
                tem_filhos,
                quantidade_filhos
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                dadosMembro.nome,
                dadosMembro.cpf,
                dadosMembro.data_nascimento,
                dadosMembro.sexo,
                dadosMembro.estado_civil,
                dadosMembro.rua,
                dadosMembro.numero,
                dadosMembro.bairro,
                dadosMembro.tempo_igreja,
                dadosMembro.participa_celula,
                dadosMembro.moradores_residencia,
                dadosMembro.tem_filhos,
                dadosMembro.quantidade_filhos
            ],
            function (error) {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        id: this.lastID,
                        ...dadosMembro
                    });
                }
            }
        );
    });
}

export function atualizar(id, dadosMembro) {
    return new Promise((resolve, reject) => {
        db.run(
            `UPDATE membros SET
                nome = ?,
                cpf = ?,
                data_nascimento = ?,
                sexo = ?,
                estado_civil = ?,
                rua = ?,
                numero = ?,
                bairro = ?,
                tempo_igreja = ?,
                participa_celula = ?,
                moradores_residencia = ?,
                tem_filhos = ?,
                quantidade_filhos = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?`,
            [
                dadosMembro.nome,
                dadosMembro.cpf,
                dadosMembro.data_nascimento,
                dadosMembro.sexo,
                dadosMembro.estado_civil,
                dadosMembro.rua,
                dadosMembro.numero,
                dadosMembro.bairro,
                dadosMembro.tempo_igreja,
                dadosMembro.participa_celula,
                dadosMembro.moradores_residencia,
                dadosMembro.tem_filhos,
                dadosMembro.quantidade_filhos,
                id
            ],
            function (error) {
                if (error) {
                    reject(error);
                } else {
                    resolve(this.changes);
                }
            }
        );
    });
}

export function excluir(id) {
    return new Promise((resolve, reject) => {
        db.run(
            'DELETE FROM membros WHERE id = ?',
            [id],
            function (error) {
                if (error) {
                    reject(error);
                } else {
                    resolve(this.changes);
                }
            }
        );
    });
}

