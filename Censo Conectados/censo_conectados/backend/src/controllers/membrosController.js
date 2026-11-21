//A função do controller é receber as requisições HTTP, extrair os dados necessários, chamar as funções do service para processar 
// esses dados e, finalmente, enviar uma resposta HTTP de volta ao cliente. Ele atua como um intermediário entre o cliente e a 
// lógica de negócios implementada no service. Sua responsabilidade é lidar com req (requisição), res (resposta) e encaminhar erros.

/*
Função	       Método HTTP	Status
listarTodos()	GET	        200
buscarPorId()	GET	        200
criar()	        POST	    201
atualizar()	    PUT	        200
excluir()	    DELETE	    204

*/


import * as membrosService from '../services/membrosService.js';

export async function listarTodos(req, res, next) {
    try{
        const membros = await membrosService.listarTodos();
        res.status(200).json(membros);
    } catch (error){
        next(error);
    }
}

export async function buscarPorId(req, res, next) {
    try{
        const id = req.params.id; 
        const membro = await membrosService.buscarPorId(Number(id));
        return res.status(200).json(membro);
        
    } catch(error){
        next(error);
    }
}

export async function criar(req, res, next) {
    try{
        const dadosMembro = req.body; 
        const novoMembro = await membrosService.criar(dadosMembro); 
        return res.status(201).json(novoMembro); 
    } catch(error){
        next(error); 
    }
}

export async function atualizar(req, res, next){
    try{
        const id = req.params.id; 
        const dadosMembro = req.body; 
        const membroAtualizado = await membrosService.atualizar(Number(id), dadosMembro);
        return res.status(200).json(membroAtualizado);

    } catch(error){
        next(error); 
    }
}

export async function excluir (req, res, next){
    try{
        const id = req.params.id;
        const membroExcluido = await membrosService.excluir(Number(id));
        return res.status(204).send();
    } catch(error){
        next(error); 
    }
}

