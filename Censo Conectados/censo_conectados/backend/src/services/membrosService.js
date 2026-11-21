import * as membrosRepository from '../repositories/membrosRepository.js';

export async function listarTodos() {
    return await membrosRepository.listarTodos();
}

export async function buscarPorId(id) {
    const membro = await membrosRepository.buscarPorId(id);
    if (!membro){
        //throw new Error(`Membro ID ${id} não encontrado`);
        throw criarErro(`Membro ID ${id} não encontrado`, 404);
    }
    return membro;
}

export async function criar(dadosMembro) {

    validarCamposObrigatorios(dadosMembro); // Valida os campos obrigatórios antes de criar o membro
    validarDadosPessoais(dadosMembro); // Valida os dados pessoais antes de criar o membro
    validarDadosNumericos(dadosMembro); // Valida os dados numéricos antes de criar o membro
    validarDadosFamiliares(dadosMembro); // Valida os dados familiares antes de criar o membro

    if(!validarCPF(dadosMembro.cpf)) {
        //throw new Error(`CPF ${dadosMembro.cpf} inválido. Não é possível criar o membro.`);
        throw criarErro(`CPF ${dadosMembro.cpf} inválido. Não é possível criar o membro.`, 400);
    } 
    
    if (await cpfExiste(dadosMembro.cpf)) {
        //throw new Error(`CPF ${dadosMembro.cpf} já existe no banco de dados. Não é possível criar o membro.`);
        throw criarErro(`CPF ${dadosMembro.cpf} já existe no banco de dados. Não é possível criar um membro com CPF duplicado.`, 400);
    }

    return await membrosRepository.criar(dadosMembro);
}

export async function atualizar(id, dadosMembro) {
    
    const membro = await membrosRepository.buscarPorId(id); 
    if (!membro){
        //throw new Error (`Membro ID ${id} não encontrado. Não é possível atualizar.`);
        throw criarErro(`Membro ID ${id} não encontrado. Não é possível atualizar.`, 404);
    }

    validarCamposObrigatorios(dadosMembro);
    validarDadosPessoais(dadosMembro);
    validarDadosNumericos(dadosMembro);
    validarDadosFamiliares(dadosMembro);

    if(!validarCPF(dadosMembro.cpf)) {
       //throw new Error(`CPF ${dadosMembro.cpf} inválido. Não é possível atualizar o membro.`)
       throw criarErro(`CPF ${dadosMembro.cpf} inválido. Não é possível atualizar o membro.`,400)
    }

    if(await cpfExiste(dadosMembro.cpf, id)){
       //throw new Error(`CPF ${dadosMembro.cpf} já existe no banco de dados. Não é possível atualizar o membro.`);
       throw criarErro(`CPF ${dadosMembro.cpf} já existe no banco de dados. Não é possível atualizar o membro.`, 400);
    }

    const alteracoes = await membrosRepository.atualizar(id, dadosMembro);

    if(alteracoes === 0) {
        //throw new Error(`Nenhuma alteração foi realizada`); 
        throw criarErro(`Nenhuma alteração foi realizada`, 400);
    }
    return {
    "mensagem": `Membro ${id} atualizado com sucesso.`, 
    "alteracoes": `${alteracoes} efetuada(s)`
    }
}

export async function excluir(id) {
    const membro = await membrosRepository.buscarPorId(id); 
    if (!membro){
        //throw new Error (`Membro ID ${id} não encontrado. Não é possível excluir.`);
        throw criarErro(`Membro ID ${id} não encontrado. Não é possível excluir.`, 404);
    }
    return await membrosRepository.excluir(id);
}


//Função que envia erros para o middleware de erro.
// O objeto Error possui como atributos nativos: message, name, stack. 
// Para enviar o código de status HTTP, adicionamos um atributo customizado chamado status.
function criarErro(mensagem, codigoStatus){
    const error = new Error(mensagem);
    error.status = codigoStatus; 
    return error;
}


//Funções de validação de CPF

//Função que verifica se o CPF já existe no banco de dados. Retorna true se existir, false caso contrário.
async function cpfExiste(cpf, idIgnorado = null) {
    const membro = await membrosRepository.buscarPorCpf(cpf);

    if(!membro) {
        return false; // Se não encontrou nenhum membro com o CPF, retorna false
    }
    if(idIgnorado !== null && membro.id === idIgnorado) {
        return false; // Se encontrou um membro com o CPF, mas é o mesmo que está sendo atualizado, retorna false
    }

    return true; 
}


// A função validarCPF recebe um CPF como entrada e verifica se ele é válido de acordo com as regras do CPF brasileiro.
function validarCPF(cpf) {
    const cpfLimpo = String(cpf).replace(/\D/g, ''); // Remove caracteres não numéricos

    // Verifica se o CPF tem 11 dígitos e não é uma sequência de números repetidos
    if (cpfLimpo.length !== 11 || /^(\d)\1{10}$/.test(cpfLimpo)) {
        return false;
    }

    let soma = 0;

    // Calcula o primeiro dígito verificador
    for (let i = 0; i < 9; i++) {
        soma += Number(cpfLimpo[i]) * (10 - i);
    }

    let primeiroDigito = (soma * 10) % 11;

    if (primeiroDigito === 10) {
        primeiroDigito = 0;
    }

    if (primeiroDigito !== Number(cpfLimpo[9])) {
        return false;
    }

    soma = 0;

    // Calcula o segundo dígito verificador
    for (let i = 0; i < 10; i++) {
        soma += Number(cpfLimpo[i]) * (11 - i);
    }

    let segundoDigito = (soma * 10) % 11;

    if (segundoDigito === 10) {
        segundoDigito = 0;
    }

    return segundoDigito === Number(cpfLimpo[10]);
}


//Função de validação de campos obrigatórios.
//Identifica os campos NOT NULL na tabela membros e verifica se eles estão presentes no objeto dadosMembro. 
// Se algum campo obrigatório estiver ausente, lança um erro com a lista de campos ausentes.
function validarCamposObrigatorios(dadosMembro) {
    const camposObrigatorios = [
        'nome',
        'cpf',
        'data_nascimento',
        'sexo',
        'estado_civil',
        'rua',
        'numero',
        'bairro',
        'tempo_igreja',
        'participa_celula',
        'moradores_residencia',
        'tem_filhos',
        'quantidade_filhos'
    ];

    const camposAusentes = camposObrigatorios.filter((campo) => {
        return dadosMembro[campo] === undefined ||
               dadosMembro[campo] === null ||
               dadosMembro[campo] === '';
    });

    if (camposAusentes.length > 0) {
        throw new Error(
            `Campos obrigatórios não informados: ${camposAusentes.join(', ')}.`
        );
    }
}

//Função de validação dos campos CHECK no banco de dados. 
// Verifica se os valores dos campos sexo e estado_civil estão dentro dos valores permitidos.
function validarDadosPessoais(dadosMembro) {

    const sexosPermitidos = ['M', 'F'];

    if (!sexosPermitidos.includes(dadosMembro.sexo)) {
        throw new Error('Sexo inválido. Informe M ou F.');
    }

    const estadosCivisPermitidos = [
        'solteiro',
        'casado',
        'divorciado',
        'viuvo',
        'separado',
        'uniao_estavel'
    ];

    if (!estadosCivisPermitidos.includes(dadosMembro.estado_civil)) {
        throw new Error('Estado civil inválido.');
    }
}

//Função para validar os campos numéricos do objeto dadosMembro.
function validarDadosNumericos(dadosMembro) {

    if (!Number.isInteger(dadosMembro.tempo_igreja) || dadosMembro.tempo_igreja < 0) {
        throw new Error('Tempo de igreja deve ser um número inteiro maior ou igual a zero.');
    }

    if (!Number.isInteger(dadosMembro.moradores_residencia) || dadosMembro.moradores_residencia < 1) {
        throw new Error('Quantidade de moradores deve ser um número inteiro maior ou igual a um.');
    }

    if (!Number.isInteger(dadosMembro.quantidade_filhos) || dadosMembro.quantidade_filhos < 0) {
        throw new Error('Quantidade de filhos deve ser um número inteiro maior ou igual a zero.');
    }
}

//Função para validar os campos relacionados à família do objeto dadosMembro.
function validarDadosFamiliares(dadosMembro) {

    if (![0, 1].includes(dadosMembro.participa_celula)) {
        throw new Error('Participação em célula deve ser 0 (não) ou 1 (sim).');
    }

    if (![0, 1].includes(dadosMembro.tem_filhos)) {
        throw new Error('O campo tem_filhos deve ser 0 (não) ou 1 (sim).');
    }

    if (dadosMembro.tem_filhos === 0 && dadosMembro.quantidade_filhos !== 0) {
        throw new Error('Se não possui filhos, a quantidade de filhos deve ser zero.');
    }

    if (dadosMembro.tem_filhos === 1 && dadosMembro.quantidade_filhos < 1) {
        throw new Error('Se possui filhos, a quantidade de filhos deve ser maior que zero.');
    }
}