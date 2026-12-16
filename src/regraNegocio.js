/* funcao recebe uma lista de objetos com os dados limpos e avalia o PR 
retornando um objeto com alertas e informacoes adicionais */
export const avaliarPR = (lista) => {
    // desestruturacao da lista de objetos vindo dos endpoints
    const { infoBase, infoReview, infoArquivo } = lista;

    const alertas = [];
    const infoAdicionais = [];

    // avalia o titulo do PR
    if (infoBase.titulo.length < 10) {
        alertas.push("Titulo muito pequeno");
    }

    // mostra mensagem se nao tiver descricao ou se estiver vazia
    if (infoBase.descricao === null || infoBase.descricao.length === 0) {
        alertas.push("PR nao possui descricao ou esta vazia");
    }

    // mostra a classificacao do PR em relacao a quantidade total de linhas
    if (infoBase.totalLinhas <= 50) {
        infoAdicionais.push("PR recebeu a classificacao de tamanho XS (extra small)");
    } else if (infoBase.totalLinhas <= 100) {
        infoAdicionais.push("PR recebeu a classificacao de tamanho S (small)");
    } else if (infoBase.totalLinhas <= 150) {
        infoAdicionais.push("PR recebeu a classificacao de tamanho M (medium)");
    } else if (infoBase.totalLinhas <= 300) {
        infoAdicionais.push("PR recebeu a classificacao de tamanho L (large)");
    } else {
        alertas.push("PR recebeu a classificacao de tamanho XL (extra large)");
    }

    // mostra informacoes sobre os reviews do PR
    if (infoReview.requisitado.length === 0 && infoReview.revisou.length === 0) {
        alertas.push("PR se encontra orfao de revisao");
    } else if (infoReview.requisitado.length !== 0 && infoReview.revisou.length === 0) {
        alertas.push(
            `Requisicao de revisao de PR enviada à ${infoReview.requisitado.join(", ")} / ainda sem resposta`
        );
    } else if (infoReview.revisou.length > 0) {
        infoAdicionais.push(`PR revisado por: ${infoReview.revisou.join(", ")}`);
    }

    const arquivosCriados = [];
    const arquivosRemovidos = [];
    const arquivosRenomeados = [];
    const arquivosModificados = [];

    for (const arquivo of infoArquivo) {
        switch (arquivo.status) {
            case "added":
                arquivosCriados.push(`Novo arquivo criado (+${arquivo.adicao})`);
                break;
            case "removed":
                arquivosRemovidos.push(`Arquivo removido (-${arquivo.delecao})`);
                break;
            case "renamed":
                if (arquivo.adicao === 0 && arquivo.delecao === 0) {
                    arquivosRenomeados.push(`Apenas renomeado/movido sem alterar o conteudo`);
                } else {
                    arquivosRenomeados.push(
                        `Renomeado e editado (+${arquivo.adicao}/-${arquivo.delecao})`
                    );
                }
                break;
            case "modified":
                if (arquivo.adicao > arquivo.delecao) {
                    arquivosModificados.push(
                        `Crescimento relevante de codigo (+${arquivo.adicao}/-${arquivo.delecao})`
                    );
                } else if (arquivo.delecao > arquivo.adicao) {
                    arquivosModificados.push(
                        `Limpeza ou remocao de codigo (+${arquivo.adicao}/-${arquivo.delecao})`
                    );
                } else {
                    arquivosModificados.push(
                        `Refatoracao ou ajuste pontual (+${arquivo.adicao}/-${arquivo.delecao})`
                    );
                }
                break;
            default:
                break;
        }
    }

    if (arquivosCriados.length > 0) {
        infoAdicionais.push(
            `Arquivos criados (${arquivosCriados.length}):\n${arquivosCriados.join("\n")}`
        );
    }
    if (arquivosRemovidos.length > 0) {
        infoAdicionais.push(
            `Arquivos removidos (${arquivosRemovidos.length}):\n${arquivosRemovidos.join("\n")}`
        );
    }
    if (arquivosRenomeados.length > 0) {
        infoAdicionais.push(
            `Arquivos renomeados (${arquivosRenomeados.length}):\n${arquivosRenomeados.join("\n")}`
        );
    }
    if (arquivosModificados.length > 0) {
        infoAdicionais.push(
            `Arquivos modificados (${arquivosModificados.length}):\n${arquivosModificados.join("\n")}`
        );
    }

    return { alertas, infoAdicionais };
};
