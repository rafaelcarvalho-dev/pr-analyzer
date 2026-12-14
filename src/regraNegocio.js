/* funcao recebe o objeto com os dados limpos e avalia o PR 
retornando um array de alertas encontrados de modo personalizado */
export const avaliarPR = (pr) => {
    const alertas = [];

    if (pr.titulo.length < 10) {
        alertas.push("Titulo muito pequeno");
    }
    if (pr.descricao === null) {
        alertas.push("PR nao possui descricao");
    } else if (pr.descricao.length === 0) {
        alertas.push("Descricao do PR esta vazia");
    }
    if (pr.totalLinhas > 300) {
        alertas.push("PR esta muito grande");
    }
    return alertas;
};
