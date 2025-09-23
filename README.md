🎲 n8n Custom Node - Random Number

Este projeto é um nó customizado para o n8n
 que gera um número aleatório entre dois valores inteiros (mínimo e máximo, inclusivos).

📌 Exemplo: Se você passar min = 5 e max = 10, o nó retornará um número aleatório entre 5 e 10 (incluindo ambos).

🚀 Como funciona

Entrada: dois parâmetros obrigatórios:

min → valor mínimo (inteiro)

max → valor máximo (inteiro)

Saída:

{
  "randomNumber": 7
}

⚙️ Instalação
Pré-requisitos

Node.js

Docker

Docker Compose

n8n

Instalar dependências
npm install

▶️ Executando Localmente com Docker

Subir containers:

docker-compose up --build -d


Acesse o n8n em: http://localhost:5678

Parar containers:

docker-compose down

🛠️ Configuração do Ambiente

As principais variáveis de ambiente no docker-compose.yml:

DB_TYPE=postgresdb

DB_POSTGRESDB_HOST=postgres

DB_POSTGRESDB_PORT=5432

DB_POSTGRESDB_DATABASE=n8n

DB_POSTGRESDB_USER=n8n

DB_POSTGRESDB_PASSWORD=n8n

N8N_CUSTOM_EXTENSIONS=/home/node/.n8n/custom

O volume:

./:/home/node/.n8n/custom


permite que o n8n carregue o seu nó customizado automaticamente.

🧪 Testes

Verificar erros:

npm run lint


Corrigir automaticamente:

npm run lintfix

📸 Exemplo no Workflow

Dentro do n8n, adicione o nó Random Number e configure os campos:

min = 1

max = 100

Conecte-o ao próximo nó do fluxo.
Resultado esperado:

{
  "randomNumber": 42
}

📜 Licença

Este projeto está sob a licença MIT.
