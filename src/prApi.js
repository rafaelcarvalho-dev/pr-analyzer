import { tratarStatusCode } from "./tratamentoRespostaApi.js";

/* funcao faz a requisicao dos dados fornecidos para a API do GitHub
e retorna o objeto como resposta json */
export const buscarDados = async (dadosPR) => {
    const resposta = await fetch(
        `https://api.github.com/repos/${dadosPR.autor}/${dadosPR.repositorio}/pulls/${dadosPR.numeroPR}`
    );

    if (!resposta.ok) {
        throw new Error(`${tratarStatusCode(resposta.status)}`);
    }

    const dadosAPI = await resposta.json();
    return dadosAPI;
};
