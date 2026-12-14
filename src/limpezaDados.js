/* funcao recebe o objeto com todos os dados do PR  
e retorna um novo objeto com os dados limpos */
export const limparDados = (pr) => {
    const prLimpo = {};
    prLimpo.autor = pr.user.login;
    prLimpo.titulo = pr.title;
    prLimpo.descricao = pr.body;
    prLimpo.totalLinhas = pr.additions + pr.deletions;
    return prLimpo;
};