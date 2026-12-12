// funcao retorna objeto com informacoes de entrada do usuario
const entradas = () => {
    const valoresEntrada = {
        autor: process.argv[2],
        repositorio: process.argv[3],
        numeroPR: process.argv[4],
    };
    return valoresEntrada;
};

/* funcao recebe o objeto fornecido pela entradas()
trata os erros de entrada das informacoes */
const tratarEntradas = (dadosEntrada) => {
    if (!dadosEntrada.autor || !dadosEntrada.repositorio || !dadosEntrada.numeroPR) {
        throw new Error("Uso correto: node index.js <autor> <repositorio> <numeroPR>");
    }
    if (!Number(dadosEntrada.numeroPR)) {
        throw new Error("ERRO! entre com o numero do PR");
    }
};

/* funcao recebe o status da resposta do fetch e usa 
para retornar mensagens personalizadas de acordo com a 
natureza do erro */
const tratarStatusCode = (status) => {
    switch (status) {
        case 403:
            return "Erro: Forbidden | Status: 403 | Mensagem: Voce nao tem permissao para acessar este recurso";
        case 404:
            return "Erro: Not Found | Status: 404 | Mensagem: O recurso solicitado nao foi encontrado";
        case 500:
            return "Erro: Internal Server Error | Status: 500 | Mensagem: Ocorreu um erro no servidor. Tente novamente mais tarde";
        default:
            return `Erro inesperado | Status: ${status}`;
    }
};

/* funcao faz a requisicao dos dados fornecidos para a API do GitHub
e retorna o objeto como resposta json */
const buscarDados = async (dadosPR) => {
    const resposta = await fetch(
        `https://api.github.com/repos/${dadosPR.autor}/${dadosPR.repositorio}/pulls/${dadosPR.numeroPR}`
    );

    if (!resposta.ok) {
        throw new Error(`${tratarStatusCode(resposta.status)}`);
    }

    const dadosAPI = await resposta.json();
    return dadosAPI;
};

/* funcao recebe o objeto com todos os dados do PR  
e retorna um novo objeto com os dados limpos */
const limparDados = (pr) => {
    const prLimpo = {};
    prLimpo.autor = pr.user.login;
    prLimpo.titulo = pr.title;
    prLimpo.descricao = pr.body;
    prLimpo.totalLinhas = pr.additions + pr.deletions;
    return prLimpo;
};

/* funcao recebe o objeto com os dados limpos e avalia o PR 
retornando um array de alertas encontrados de modo personalizado */
const avaliarPR = (pr) => {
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

/* funcao recebe tanto o objeto com os dados limpos quanto
a lista de alertas e exibe o relatorio final do PR para o usuario */
const exibirRelatorio = (pr, alertas) => {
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

/* funcao cerebro de toda a aplicacao, tem a responsabilidade de
executar todas as funcoes acima dela */
const main = async () => {
    try {
        const dados = entradas();
        tratarEntradas(dados);
        const busca = await buscarDados(dados);
        const prLimpo = limparDados(busca);
        const alertas = avaliarPR(prLimpo);
        exibirRelatorio(prLimpo, alertas);
    } catch (error) {
        console.error(error.message);
    }
};

main();
// funcao retorna objeto com informacoes de entrada do usuario
const entradas = () => {
    const valoresEntrada = {
        autor: process.argv[2],
        repositorio: process.argv[3],
        numeroPR: process.argv[4],
    };
    return valoresEntrada;
};

/* funcao recebe o objeto fornecido pela entradas()
trata os erros de entrada das informacoes */
const tratarEntradas = (dadosEntrada) => {
    if (!dadosEntrada.autor || !dadosEntrada.repositorio || !dadosEntrada.numeroPR) {
        throw new Error("Uso correto: node index.js <autor> <repositorio> <numeroPR>");
    }
    if (!Number(dadosEntrada.numeroPR)) {
        throw new Error("ERRO! entre com o numero do PR");
    }
};

/* funcao recebe o status da resposta do fetch e usa 
para retornar mensagens personalizadas de acordo com a 
natureza do erro */
const tratarStatusCode = (status) => {
    switch (status) {
        case 403:
            return "Erro: Forbidden | Status: 403 | Mensagem: Voce nao tem permissao para acessar este recurso";
        case 404:
            return "Erro: Not Found | Status: 404 | Mensagem: O recurso solicitado nao foi encontrado";
        case 500:
            return "Erro: Internal Server Error | Status: 500 | Mensagem: Ocorreu um erro no servidor. Tente novamente mais tarde";
        default:
            return `Erro inesperado | Status: ${status}`;
    }
};

/* funcao faz a requisicao dos dados fornecidos para a API do GitHub
e retorna o objeto como resposta json */
const buscarDados = async (dadosPR) => {
    const resposta = await fetch(
        `https://api.github.com/repos/${dadosPR.autor}/${dadosPR.repositorio}/pulls/${dadosPR.numeroPR}`
    );

    if (!resposta.ok) {
        throw new Error(`${tratarStatusCode(resposta.status)}`);
    }

    const dadosAPI = await resposta.json();
    return dadosAPI;
};

/* funcao recebe o objeto com todos os dados do PR  
e retorna um novo objeto com os dados limpos */
const limparDados = (pr) => {
    const prLimpo = {};
    prLimpo.autor = pr.user.login;
    prLimpo.titulo = pr.title;
    prLimpo.descricao = pr.body;
    prLimpo.totalLinhas = pr.additions + pr.deletions;
    return prLimpo;
};

/* funcao recebe o objeto com os dados limpos e avalia o PR 
retornando um array de alertas encontrados de modo personalizado */
const avaliarPR = (pr) => {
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

/* funcao recebe tanto o objeto com os dados limpos quanto
a lista de alertas e exibe o relatorio final do PR para o usuario */
const exibirRelatorio = (pr, alertas) => {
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

/* funcao cerebro de toda a aplicacao, tem a responsabilidade de
executar todas as funcoes acima dela */
const main = async () => {
    try {
        const dados = entradas();
        tratarEntradas(dados);
        const busca = await buscarDados(dados);
        const prLimpo = limparDados(busca);
        const alertas = avaliarPR(prLimpo);
        exibirRelatorio(prLimpo, alertas);
    } catch (error) {
        console.error(error.message);
    }
};

main();
// funcao retorna objeto com informacoes de entrada do usuario
const entradas = () => {
    const valoresEntrada = {
        autor: process.argv[2],
        repositorio: process.argv[3],
        numeroPR: process.argv[4],
    };
    return valoresEntrada;
};

/* funcao recebe o objeto fornecido pela entradas()
trata os erros de entrada das informacoes */
const tratarEntradas = (dadosEntrada) => {
    if (!dadosEntrada.autor || !dadosEntrada.repositorio || !dadosEntrada.numeroPR) {
        throw new Error("Uso correto: node index.js <autor> <repositorio> <numeroPR>");
    }
    if (!Number(dadosEntrada.numeroPR)) {
        throw new Error("ERRO! entre com o numero do PR");
    }
};

/* funcao recebe o status da resposta do fetch e usa 
para retornar mensagens personalizadas de acordo com a 
natureza do erro */
const tratarStatusCode = (status) => {
    switch (status) {
        case 403:
            return "Erro: Forbidden | Status: 403 | Mensagem: Voce nao tem permissao para acessar este recurso";
        case 404:
            return "Erro: Not Found | Status: 404 | Mensagem: O recurso solicitado nao foi encontrado";
        case 500:
            return "Erro: Internal Server Error | Status: 500 | Mensagem: Ocorreu um erro no servidor. Tente novamente mais tarde";
        default:
            return `Erro inesperado | Status: ${status}`;
    }
};

/* funcao faz a requisicao dos dados fornecidos para a API do GitHub
e retorna o objeto como resposta json */
const buscarDados = async (dadosPR) => {
    const resposta = await fetch(
        `https://api.github.com/repos/${dadosPR.autor}/${dadosPR.repositorio}/pulls/${dadosPR.numeroPR}`
    );

    if (!resposta.ok) {
        throw new Error(`${tratarStatusCode(resposta.status)}`);
    }

    const dadosAPI = await resposta.json();
    return dadosAPI;
};

/* funcao recebe o objeto com todos os dados do PR  
e retorna um novo objeto com os dados limpos */
const limparDados = (pr) => {
    const prLimpo = {};
    prLimpo.autor = pr.user.login;
    prLimpo.titulo = pr.title;
    prLimpo.descricao = pr.body;
    prLimpo.totalLinhas = pr.additions + pr.deletions;
    return prLimpo;
};

/* funcao recebe o objeto com os dados limpos e avalia o PR 
retornando um array de alertas encontrados de modo personalizado */
const avaliarPR = (pr) => {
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

/* funcao recebe tanto o objeto com os dados limpos quanto
a lista de alertas e exibe o relatorio final do PR para o usuario */
const exibirRelatorio = (pr, alertas) => {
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

/* funcao cerebro de toda a aplicacao, tem a responsabilidade de
executar todas as funcoes acima dela */
const main = async () => {
    try {
        const dados = entradas();
        tratarEntradas(dados);
        const busca = await buscarDados(dados);
        const prLimpo = limparDados(busca);
        const alertas = avaliarPR(prLimpo);
        exibirRelatorio(prLimpo, alertas);
    } catch (error) {
        console.error(error.message);
    }
};

main();
// funcao retorna objeto com informacoes de entrada do usuario
const entradas = () => {
    const valoresEntrada = {
        autor: process.argv[2],
        repositorio: process.argv[3],
        numeroPR: process.argv[4],
    };
    return valoresEntrada;
};

/* funcao recebe o objeto fornecido pela entradas()
trata os erros de entrada das informacoes */
const tratarEntradas = (dadosEntrada) => {
    if (!dadosEntrada.autor || !dadosEntrada.repositorio || !dadosEntrada.numeroPR) {
        throw new Error("Uso correto: node index.js <autor> <repositorio> <numeroPR>");
    }
    if (!Number(dadosEntrada.numeroPR)) {
        throw new Error("ERRO! entre com o numero do PR");
    }
};

/* funcao recebe o status da resposta do fetch e usa 
para retornar mensagens personalizadas de acordo com a 
natureza do erro */
const tratarStatusCode = (status) => {
    switch (status) {
        case 403:
            return "Erro: Forbidden | Status: 403 | Mensagem: Voce nao tem permissao para acessar este recurso";
        case 404:
            return "Erro: Not Found | Status: 404 | Mensagem: O recurso solicitado nao foi encontrado";
        case 500:
            return "Erro: Internal Server Error | Status: 500 | Mensagem: Ocorreu um erro no servidor. Tente novamente mais tarde";
        default:
            return `Erro inesperado | Status: ${status}`;
    }
};

/* funcao faz a requisicao dos dados fornecidos para a API do GitHub
e retorna o objeto como resposta json */
const buscarDados = async (dadosPR) => {
    const resposta = await fetch(
        `https://api.github.com/repos/${dadosPR.autor}/${dadosPR.repositorio}/pulls/${dadosPR.numeroPR}`
    );

    if (!resposta.ok) {
        throw new Error(`${tratarStatusCode(resposta.status)}`);
    }

    const dadosAPI = await resposta.json();
    return dadosAPI;
};

/* funcao recebe o objeto com todos os dados do PR  
e retorna um novo objeto com os dados limpos */
const limparDados = (pr) => {
    const prLimpo = {};
    prLimpo.autor = pr.user.login;
    prLimpo.titulo = pr.title;
    prLimpo.descricao = pr.body;
    prLimpo.totalLinhas = pr.additions + pr.deletions;
    return prLimpo;
};

/* funcao recebe o objeto com os dados limpos e avalia o PR 
retornando um array de alertas encontrados de modo personalizado */
const avaliarPR = (pr) => {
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

/* funcao recebe tanto o objeto com os dados limpos quanto
a lista de alertas e exibe o relatorio final do PR para o usuario */
const exibirRelatorio = (pr, alertas) => {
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

/* funcao cerebro de toda a aplicacao, tem a responsabilidade de
executar todas as funcoes acima dela */
const main = async () => {
    try {
        const dados = entradas();
        tratarEntradas(dados);
        const busca = await buscarDados(dados);
        const prLimpo = limparDados(busca);
        const alertas = avaliarPR(prLimpo);
        exibirRelatorio(prLimpo, alertas);
    } catch (error) {
        console.error(error.message);
    }
};

main();
// funcao retorna objeto com informacoes de entrada do usuario
const entradas = () => {
    const valoresEntrada = {
        autor: process.argv[2],
        repositorio: process.argv[3],
        numeroPR: process.argv[4],
    };
    return valoresEntrada;
};

/* funcao recebe o objeto fornecido pela entradas()
trata os erros de entrada das informacoes */
const tratarEntradas = (dadosEntrada) => {
    if (!dadosEntrada.autor || !dadosEntrada.repositorio || !dadosEntrada.numeroPR) {
        throw new Error("Uso correto: node index.js <autor> <repositorio> <numeroPR>");
    }
    if (!Number(dadosEntrada.numeroPR)) {
        throw new Error("ERRO! entre com o numero do PR");
    }
};

/* funcao recebe o status da resposta do fetch e usa 
para retornar mensagens personalizadas de acordo com a 
natureza do erro */
const tratarStatusCode = (status) => {
    switch (status) {
        case 403:
            return "Erro: Forbidden | Status: 403 | Mensagem: Voce nao tem permissao para acessar este recurso";
        case 404:
            return "Erro: Not Found | Status: 404 | Mensagem: O recurso solicitado nao foi encontrado";
        case 500:
            return "Erro: Internal Server Error | Status: 500 | Mensagem: Ocorreu um erro no servidor. Tente novamente mais tarde";
        default:
            return `Erro inesperado | Status: ${status}`;
    }
};

/* funcao faz a requisicao dos dados fornecidos para a API do GitHub
e retorna o objeto como resposta json */
const buscarDados = async (dadosPR) => {
    const resposta = await fetch(
        `https://api.github.com/repos/${dadosPR.autor}/${dadosPR.repositorio}/pulls/${dadosPR.numeroPR}`
    );

    if (!resposta.ok) {
        throw new Error(`${tratarStatusCode(resposta.status)}`);
    }

    const dadosAPI = await resposta.json();
    return dadosAPI;
};

/* funcao recebe o objeto com todos os dados do PR  
e retorna um novo objeto com os dados limpos */
const limparDados = (pr) => {
    const prLimpo = {};
    prLimpo.autor = pr.user.login;
    prLimpo.titulo = pr.title;
    prLimpo.descricao = pr.body;
    prLimpo.totalLinhas = pr.additions + pr.deletions;
    return prLimpo;
};

/* funcao recebe o objeto com os dados limpos e avalia o PR 
retornando um array de alertas encontrados de modo personalizado */
const avaliarPR = (pr) => {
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

/* funcao recebe tanto o objeto com os dados limpos quanto
a lista de alertas e exibe o relatorio final do PR para o usuario */
const exibirRelatorio = (pr, alertas) => {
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

/* funcao cerebro de toda a aplicacao, tem a responsabilidade de
executar todas as funcoes acima dela */
const main = async () => {
    try {
        const dados = entradas();
        tratarEntradas(dados);
        const busca = await buscarDados(dados);
        const prLimpo = limparDados(busca);
        const alertas = avaliarPR(prLimpo);
        exibirRelatorio(prLimpo, alertas);
    } catch (error) {
        console.error(error.message);
    }
};

main();
// funcao retorna objeto com informacoes de entrada do usuario
const entradas = () => {
    const valoresEntrada = {
        autor: process.argv[2],
        repositorio: process.argv[3],
        numeroPR: process.argv[4],
    };
    return valoresEntrada;
};

/* funcao recebe o objeto fornecido pela entradas()
trata os erros de entrada das informacoes */
const tratarEntradas = (dadosEntrada) => {
    if (!dadosEntrada.autor || !dadosEntrada.repositorio || !dadosEntrada.numeroPR) {
        throw new Error("Uso correto: node index.js <autor> <repositorio> <numeroPR>");
    }
    if (!Number(dadosEntrada.numeroPR)) {
        throw new Error("ERRO! entre com o numero do PR");
    }
};

/* funcao recebe o status da resposta do fetch e usa 
para retornar mensagens personalizadas de acordo com a 
natureza do erro */
const tratarStatusCode = (status) => {
    switch (status) {
        case 403:
            return "Erro: Forbidden | Status: 403 | Mensagem: Voce nao tem permissao para acessar este recurso";
        case 404:
            return "Erro: Not Found | Status: 404 | Mensagem: O recurso solicitado nao foi encontrado";
        case 500:
            return "Erro: Internal Server Error | Status: 500 | Mensagem: Ocorreu um erro no servidor. Tente novamente mais tarde";
        default:
            return `Erro inesperado | Status: ${status}`;
    }
};

/* funcao faz a requisicao dos dados fornecidos para a API do GitHub
e retorna o objeto como resposta json */
const buscarDados = async (dadosPR) => {
    const resposta = await fetch(
        `https://api.github.com/repos/${dadosPR.autor}/${dadosPR.repositorio}/pulls/${dadosPR.numeroPR}`
    );

    if (!resposta.ok) {
        throw new Error(`${tratarStatusCode(resposta.status)}`);
    }

    const dadosAPI = await resposta.json();
    return dadosAPI;
};

/* funcao recebe o objeto com todos os dados do PR  
e retorna um novo objeto com os dados limpos */
const limparDados = (pr) => {
    const prLimpo = {};
    prLimpo.autor = pr.user.login;
    prLimpo.titulo = pr.title;
    prLimpo.descricao = pr.body;
    prLimpo.totalLinhas = pr.additions + pr.deletions;
    return prLimpo;
};

/* funcao recebe o objeto com os dados limpos e avalia o PR 
retornando um array de alertas encontrados de modo personalizado */
const avaliarPR = (pr) => {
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

/* funcao recebe tanto o objeto com os dados limpos quanto
a lista de alertas e exibe o relatorio final do PR para o usuario */
const exibirRelatorio = (pr, alertas) => {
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

/* funcao cerebro de toda a aplicacao, tem a responsabilidade de
executar todas as funcoes acima dela */
const main = async () => {
    try {
        const dados = entradas();
        tratarEntradas(dados);
        const busca = await buscarDados(dados);
        const prLimpo = limparDados(busca);
        const alertas = avaliarPR(prLimpo);
        exibirRelatorio(prLimpo, alertas);
    } catch (error) {
        console.error(error.message);
    }
};

main();
