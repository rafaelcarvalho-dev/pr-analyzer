import { tratarEntradas } from "./src/tratamentoEntrada.js";
import { buscarDados } from "./src/prApi.js";
import { limparDados } from "./src/limpezaDados.js";
import { avaliarPR } from "./src/regraNegocio.js";
import { exibirRelatorio } from "./src/exibicaoRelatorio.js";

// funcao retorna objeto com informacoes de entrada do usuario
const entradas = () => {
    const valoresEntrada = {
        autor: process.argv[2],
        repositorio: process.argv[3],
        numeroPR: process.argv[4],
    };
    return valoresEntrada;
};

/* funcao cerebro de toda a aplicacao, tem a responsabilidade de
executar todas as funcoes e tratar qualquer erro de requisicao */
const main = async () => {
    try {
        const dados = entradas();
        tratarEntradas(dados);
        const busca = await buscarDados(dados);
        const listaInfoPR = limparDados(busca);
        const alertas = avaliarPR(listaInfoPR);
        exibirRelatorio(listaInfoPR, alertas);
    } catch (error) {
        console.error(error.message);
    }
};

main();
