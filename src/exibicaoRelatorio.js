/* funcao recebe tanto o objeto com os dados limpos quanto
a lista de alertas e exibe o relatorio final do PR para o usuario */
export const exibirRelatorio = (pr, alertas) => {
    console.log(`\nPR de: ${pr.autor} | Titulo: ${pr.titulo} | Linhas: ${pr.totalLinhas}`);

    if (alertas.length === 0) {
        console.log(`\nNenhum problema encontrado! PR pronto para revisao`);
    } else {
        console.log(`\nProblemas encontrados (${alertas.length}):\n`);
        for (const alerta of alertas) {
            console.log(`- ${alerta}`);
        }
    }
};