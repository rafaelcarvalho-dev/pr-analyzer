# PR Analyzer

A command-line tool that fetches a GitHub Pull Request through the REST API and checks it against a few review-readiness rules, printing a report with the alerts found and extra information about the PR.

> **Note:** This repository was created for study purposes only.

Built with plain Node.js, with no frameworks and no external dependencies, focusing on consuming a REST API with the Fetch API, error handling, and small modules with a single responsibility.

## What's inside

- A CLI that receives the repository owner, the repository name, and the PR number
- Three parallel requests to the GitHub REST API with `Promise.all`:
  - `GET /repos/{owner}/{repo}/pulls/{number}` (PR data)
  - `GET /repos/{owner}/{repo}/pulls/{number}/reviews` (reviews)
  - `GET /repos/{owner}/{repo}/pulls/{number}/files` (modified files)
- Review rules that turn the PR data into alerts
- A size classification (XS to XL) based on the total of changed lines
- A per-file summary (created, removed, renamed and modified files)
- Custom error messages for the most common HTTP status codes (`403`, `404`, `500`)

## Rules checked

Alerts point out problems that should be fixed before the review:

| Rule                                                 | Alert                                         |
| ---------------------------------------------------- | --------------------------------------------- |
| Title shorter than 10 characters                     | Title is too short                            |
| Description is `null` or empty                       | PR has no description or it is empty          |
| `additions + deletions` greater than 300             | PR is classified as XL (extra large)          |
| No reviewer requested and no review made             | PR is orphaned (no reviewer)                  |
| Reviewer requested but no review made yet            | Review requested, still waiting for an answer |

The additional information is shown even when the PR has no alerts:

| Information         | Rule                                                                                      |
| ------------------- | ----------------------------------------------------------------------------------------- |
| Size classification | XS (up to 50 lines), S (up to 100), M (up to 150), L (up to 300)                          |
| Reviewers           | Lists who already reviewed the PR                                                         |
| Modified files      | `added`, `removed` and `renamed` files, plus `modified` files tagged by additions vs. deletions |

## Project structure

```
pr-analyzer/
├── src/
│   ├── tratamentoEntrada.js       # validates the command-line arguments
│   ├── prApi.js                   # requests the PR, reviews and files from the GitHub API
│   ├── tratamentoRespostaApi.js   # custom messages for HTTP status codes
│   ├── limpezaDados.js            # keeps only the fields needed for the analysis
│   ├── regraNegocio.js            # applies the rules and returns alerts and extra info
│   └── exibicaoRelatorio.js       # prints the final report
├── .gitignore                     # ignores node_modules/ and .env
├── index.js                       # CLI entry point, orchestrates the steps
├── package.json                   # project metadata (ES modules enabled)
└── README.md
```

`index.js` reads the arguments and `main()` orchestrates one module per step:

1. `entradas()` reads the arguments from `process.argv`
2. `tratarEntradas()` validates them
3. `buscarDados()` requests the PR, the reviews and the files from the GitHub API
4. `limparDados()` keeps only the fields needed for the analysis
5. `avaliarPR()` applies the rules and returns the alerts and the additional information
6. `exibirRelatorio()` prints the final report

Any error thrown along the way is caught in `main()` and printed as a message.

## Requirements

- [Node.js](https://nodejs.org/) 18 or higher (the built-in `fetch` is required)

Check your installation:

```bash
node -v
```

## Running locally

The project has no dependencies, so `npm install` is not needed.

```bash
git clone https://github.com/rafaelcarvalho-dev/pr-analyzer.git
cd pr-analyzer
```

Then run it with the owner, the repository name, and the PR number:

```bash
node index.js <owner> <repository> <pr-number>
```

```bash
node index.js octocat Hello-World 1
```

## Example output

Output for a PR that has a short title, no description, more than 300 changed lines, and a requested reviewer who has not answered yet (the report messages are currently printed in Portuguese):

```
PR de: dev_carvalho | Titulo: fix | Linhas: 460

Problemas encontrados (4):

- Titulo muito pequeno
- PR nao possui descricao ou esta vazia
- PR recebeu a classificacao de tamanho XL (extra large)
- Requisicao de revisao de PR enviada à maria-dev / ainda sem resposta

Informacoes adicionais (3):

- Arquivos criados (1):
Novo arquivo criado (+120)

- Arquivos removidos (1):
Arquivo removido (-80)

- Arquivos modificados (1):
Crescimento relevante de codigo (+260/-0)
```

When nothing is wrong, the report shows `Nenhum problema encontrado! PR pronto para revisao`.

## Limitations

- Requests are unauthenticated, so GitHub's rate limit applies (60 requests per hour per IP), and each run makes 3 requests. When the limit is exceeded, the API answers with `403`.
- Only public repositories can be reached without a token.
- Only the first page of reviews and files returned by the API is analyzed.

## Commit convention

This repository follows [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add pull request analysis rules
```

## Technologies

- JavaScript (ES modules)
- Node.js
- npm
- GitHub REST API
- Git and GitHub

## Next steps

- Add `.env` support to store a GitHub token and raise the rate limit
- Translate the report messages to English
- Handle pagination for PRs with many files and reviews

## Author

**Rafael Carvalho** — [GitHub](https://github.com/rafaelcarvalho-dev) · [LinkedIn](https://www.linkedin.com/in/rafael-carvalho-95860a3b0/)
