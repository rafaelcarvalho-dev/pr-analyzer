/* funcao recebe duas listas contendo lista de objetos
e exibe o relatorio final do PR para o usuario */
export const exibirRelatorio = (lista, informacoesPR) => {
    
    // desestruturacao das duas listas de objetos
    const { infoBase, infoReview, infoArquivo } = lista;
    const { alertas, infoAdicionais } = informacoesPR;

    // mensagem base
    console.log(
        `\nPR de: ${infoBase.autor} | Titulo: ${infoBase.titulo} | Linhas: ${infoBase.totalLinhas}`
    );

    // verificacao dos problemas encontrados no PR
    if (alertas.length === 0) {
        console.log(`\nNenhum problema encontrado! PR pronto para revisao`);
    } else {
        console.log(`\nProblemas encontrados (${alertas.length}):\n`);
        for (const alerta of alertas) {
            console.log(`- ${alerta}`);
        }
    }

    /* mostra informacoes adicionais do PR para o usuario 
    usando o for of para percorrer a lista de informacoes */
    if (infoAdicionais.length !== 0) {
        console.log(`\nInformacoes adicionais (${infoAdicionais.length}):`);
        for (const info of infoAdicionais) {
            console.log(`\n- ${info}`);
        }
    }
};
