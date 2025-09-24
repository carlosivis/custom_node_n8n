# 🎲 n8n Custom Node - Random Number

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Bem-vindo! Este é um nó customizado para o [n8n](https://n8n.io/) que gera um número inteiro aleatório dentro de um intervalo que você define. O projeto foi criado com base no [n8n-nodes-starter](https://github.com/n8n-io/n8n-nodes-starter)

📌 **Exemplo Rápido:** Se você configurar `min` como `5` e `max` como `10`, o nó retornará um número aleatório entre 5 e 10 (incluindo ambos).

---

## ✨ Funcionalidades

*   Gera um número inteiro aleatório.
*   Permite definir um valor **mínimo** e **máximo**.
*   O intervalo é **inclusivo**, ou seja, os valores mínimo e máximo podem ser sorteados.

---

## 🚀 Como Usar

### Parâmetros de Entrada

O nó espera dois parâmetros obrigatórios:

*   `min`: O menor valor inteiro possível para o sorteio.
*   `max`: O maior valor inteiro possível para o sorteio.

### Exemplo de Saída

O resultado será um objeto JSON com a chave `randomNumber`:

```json
{
  "randomNumber": 7
}
```

### Exemplo no Workflow

1.  No seu workflow n8n, adicione o nó **Random**.
2.  Configure os campos de entrada. Por exemplo:
    *   `min`: 1
    *   `max`: 100
3.  Conecte-o ao próximo nó do seu fluxo.

O resultado será algo como:

```json
{
  "randomNumber": 42
}
```

---

## ⚙️ Instalação e Desenvolvimento

Siga os passos abaixo para instalar e rodar o projeto localmente.

### Pré-requisitos Adicionais
*   [Node.js](https://nodejs.org/pt) (versão 22 ou superior)

*   [npm](https://docs.npmjs.com/) (geralmente vem com o Node.js)

*   [Docker Compose](https://docs.docker.com/compose/install/)

### Passos de Instalação

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/carlosivis/custom_node_n8n
    cd custom_node_n8n
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Build:**
    ```bash
    npm run build
    ```

### Executando Localmente com Docker

1.  **Suba os containers:**
    Este comando irá construir e iniciar o n8n com o seu nó customizado.
    ```bash
    docker-compose up --build -d
    ```

2.  **Acesse o n8n:**
    Abra seu navegador e acesse http://localhost:5678.

3.  **Pare os containers:**
    Para parar a execução, use:
    ```bash
    docker-compose down
    ```

### Configuração do Ambiente

O arquivo `docker-compose.yml` é configurado para que o n8n carregue automaticamente os nós customizados. A linha mais importante é a definição do volume:

```yaml
volumes:
  - ./:/home/node/.n8n/custom
```

Isso mapeia o diretório atual do projeto para a pasta de extensões customizadas do n8n dentro do container.

---

## 🧪 Testes e Qualidade de Código

Para garantir a qualidade do código, utilizamos o ESLint.

*   **Verificar erros de lint:**
    ```bash
    npm run lint
    ```

*   **Corrigir erros automaticamente:**
    ```bash
    npm run lintfix
    ```

---

## 📜 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE.md para mais detalhes.
