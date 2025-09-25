#  Random Node para n8n

Este repositório contém um **Custom Node para o n8n** que gera números aleatórios utilizando a API do [Random.org](https://www.random.org/).

---

##  Pré-requisitos

- **Node.js** 18+ (para compilar o código do node customizado).
- **Docker** + **Docker Compose**.
- **PostgreSQL** (já incluso no `docker-compose.yml`).

---

##  Estrutura do projeto

```
n8n-random-node/
│── docker-compose.yml      # Configuração do n8n + PostgreSQL
│── package.json            # Dependências do projeto
│── tsconfig.json           # Configuração do TypeScript
│── README.md               # Documentação
│── .n8n/
│   └── custom-nodes/
│       └── Random/
│           ├── Random.node.ts   # Código do node customizado
│           └── random-icon.svg  # Ícone do node
```

---

##  Instalação

Clone este repositório e instale as dependências:

```bash
git clone https://github.com/seu-usuario/n8n-random-node.git
cd n8n-random-node
npm install
```

---

## ▶ Executando o projeto

Suba os containers do n8n + PostgreSQL:

```bash
docker-compose up -d
```

O n8n estará disponível em:  
 [http://localhost:5678](http://localhost:5678)

---

##  Configuração do Node Customizado

1. O node foi colocado em:  
   ```
   .n8n/custom-nodes/Random/Random.node.ts
   ```
2. O `docker-compose.yml` já monta esta pasta para dentro do container n8n.
3. Ao subir o n8n, o custom node estará disponível automaticamente na interface.

---

##  Testes

Para compilar e verificar se não há erros no TypeScript:

```bash
npm run build
```

Dentro do n8n:
- Arraste o node **Random** para o fluxo.
- Configure os parâmetros `Min` e `Max`.
- Execute o fluxo → será retornado um número aleatório vindo da API Random.org.

---

## 📌 Informações adicionais

- **API usada**: [Random.org Integers](https://www.random.org/integers/?num=1&min=1&max=60&col=1&base=10&format=plain&rnd=new)  
- **Ícone SVG**: incluído em `random-icon.svg`  
- **Extensibilidade**: novos nós podem ser adicionados em `.n8n/custom-nodes/`.

---
