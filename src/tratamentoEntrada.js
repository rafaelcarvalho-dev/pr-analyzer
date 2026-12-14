/* funcao recebe o objeto fornecido pela entradas()
trata os erros de entrada das informacoes */
export const tratarEntradas = (dadosEntrada) => {
    if (!dadosEntrada.autor || !dadosEntrada.repositorio || !dadosEntrada.numeroPR) {
        throw new Error("Uso correto: node index.js <autor> <repositorio> <numeroPR>");
    }
    if (!Number(dadosEntrada.numeroPR)) {
        throw new Error("ERRO! entre com o numero do PR");
    }
};

