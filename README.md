# PR Analyzer

A command-line tool that fetches a GitHub Pull Request through the REST API and checks it against a few review-readiness rules, printing a report with the alerts found.

> **Note:** This repository was created for study purposes only.

Built with plain Node.js, with no frameworks and no external dependencies, focusing on consuming a REST API with the Fetch API, error handling, and small functions with a single responsibility.

## What's inside

- A CLI that receives the repository owner, the repository name, and the PR number
- A request to the GitHub REST API (`GET /repos/{owner}/{repo}/pulls/{number}`)
- Three review rules applied to the PR data
- Custom error messages for the most common HTTP status codes (`403`, `404`, `500`)

## Rules checked

| Rule | Alert |
| --- | --- |
| Title shorter than 10 characters | Title is too short |
| Description is `null` or empty | PR has no description |
| `additions + deletions` greater than 300 | PR is too large |

## Project structure

```
pr-analyzer/
├── .gitignore       # ignores node_modules/ and .env
├── index.js         # CLI entry point and all the logic
├── package.json     # project metadata (ES modules enabled)
└── README.md
```

Inside `index.js`, each step is a small function and `main()` orchestrates them:

1. `entradas()` reads the arguments from `process.argv`
2. `tratarEntradas()` validates them
3. `buscarDados()` requests the PR from the GitHub API
4. `limparDados()` keeps only the fields needed for the analysis
5. `avaliarPR()` applies the rules and returns a list of alerts
6. `exibirRelatorio()` prints the final report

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

Illustrative output for a PR that breaks all three rules (the report messages are currently printed in Portuguese):

```
PR de: dev_carvalho | Titulo: fix | Linhas: 460

Problemas encontrados (3):

- Titulo muito pequeno
- PR nao possui descricao
- PR esta muito grande
```

## Limitations

- Requests are unauthenticated, so GitHub's rate limit applies (60 requests per hour per IP). When it is exceeded, the API answers with `403`.
- Only public repositories can be reached without a token.

## Commit convention

This repository follows [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add pull request analysis rules
```

## Technologies

- JavaScript
- Node.js
- npm
- GitHub REST API
- Git and GitHub

## Next steps

- Split the code into modules using `import` and `export`
- Read the files modified in the PR (`/files` endpoint)
- Add `.env` support (for example, to store a GitHub token)

## Author

**Rafael Carvalho** — [GitHub](https://github.com/rafaelcarvalho-dev) · [LinkedIn](https://www.linkedin.com/in/rafael-carvalho-95860a3b0/)
