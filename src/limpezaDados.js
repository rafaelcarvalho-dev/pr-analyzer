/* funcao recebe o objeto com todos os dados das requisicoes feitas do PR  
e retorna um novo objeto filtrado com dados base, de review e de arquivos modificados */
export const limparDados = (lista) => {
    // desestruturacao da lista de objetos vindo da requisicao
    const { prPrincipal, prReview, prArquivos } = lista;

    const infoBase = {
        autor: prPrincipal.user.login,
        titulo: prPrincipal.title,
        descricao: prPrincipal.body,
        totalLinhas: prPrincipal.additions + prPrincipal.deletions,
    };

    // funcao para limpar os arrays e obter apenas a informacao
    const review = () => {
        const requisitado = prPrincipal.requested_reviewers.map((item) => {
            return item.login;
        });
        const revisou = prReview.map((item) => {
            return item.user.login;
        });
        return {
            requisitado,
            revisou,
        };
    };

    // guarda a chamada da funcao review em infoReview
    const infoReview = review();

    /* usa o map para percorrer cada item do array de arquivos
    para fazer um objeto para cada arquivo */
    const infoArquivo = prArquivos.map((arquivo) => ({
        nomeArquivo: arquivo.filename,
        status: arquivo.status,
        adicao: arquivo.additions,
        delecao: arquivo.deletions,
    }));

    return {
        infoBase,
        infoReview,
        infoArquivo,
    };
};
