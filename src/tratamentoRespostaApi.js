/* funcao recebe o status de resposta da requisicao e usa 
para retornar mensagens personalizadas de acordo com a 
natureza do erro */
export const tratarStatusCode = (status) => {
    switch (status) {
        case 403:
            return "Erro: Forbidden | Status: 403 | Mensagem: Voce nao tem permissao para acessar este recurso";
        case 404:
            return "Erro: Not Found | Status: 404 | Mensagem: O recurso solicitado nao foi encontrado";
        case 500:
            return "Erro: Internal Server Error | Status: 500 | Mensagem: Ocorreu um erro no servidor. Tente novamente mais tarde";
        default:
            return `Erro inesperado | Status: ${status}`;
    }
};
