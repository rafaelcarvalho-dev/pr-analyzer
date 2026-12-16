import { tratarStatusCode } from "./tratamentoRespostaApi.js";

/* funcao faz a requisicao dos dados fornecidos para a API do GitHub
e retorna o objeto como resposta json */
export const buscarDados = async (dadosPR) => {
    // bate em cada endpoint necessario na aplicacao
    const baseUrl = `https://api.github.com/repos/${dadosPR.autor}/${dadosPR.repositorio}/pulls/${dadosPR.numeroPR}`;

    const objetoPrincipal = fetch(`${baseUrl}`);

    const objetoReview = fetch(`${baseUrl}/reviews`);

    const objetoArquivosAlterados = fetch(`${baseUrl}/files`);

    // desestruturacao das promises para 3 variaveis
    const [resPrincipal, resReview, resArquivos] = await Promise.all([
        objetoPrincipal,
        objetoReview,
        objetoArquivosAlterados,
    ]);

    // recebe qualquer objeto que de erro durante a requisicao
    const respostaComErro = [resPrincipal, resReview, resArquivos].find((res) => !res.ok);

    if (respostaComErro) {
        throw new Error(`${tratarStatusCode(respostaComErro.status)}`);
    }

    // desestruturacao para retorno da funcao com os objetos .json()
    const [prPrincipal, prReview, prArquivos] = await Promise.all([
        resPrincipal.json(),
        resReview.json(),
        resArquivos.json(),
    ]);

    return {
        prPrincipal,
        prReview,
        prArquivos,
    };
};
