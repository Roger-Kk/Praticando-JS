// A responsabilidade do Middleware de erro é capturar erros que ocorrem durante o processamento das requisições HTTP e enviar 
// uma resposta apropriada ao cliente. Ele atua como um ponto centralizado para lidar com erros, garantindo que a aplicação 
// não quebre e fornecendo informações úteis sobre o erro.

// O Middleware de erro é colocado no final da cadeia de middlewares e rotas, para que ele possa capturar qualquer erro que 
// não tenha sido tratado anteriormente. Ele recebe quatro parâmetros: err (o objeto de erro), req (a requisição), res (a resposta) 
// e next (uma função para passar o controle para o próximo middleware, se necessário).

export function erroMiddleware(error, req, res, next) {
    console.error(error); // Loga o erro no console para fins de depuração

    const codigoStatus = error.status || 500; // Define o código de status HTTP, padrão é 500 (Erro Interno do Servidor)

    return res.status(codigoStatus).json({
        "mensagem": error.message || "Erro interno do servidor"
    })
}




