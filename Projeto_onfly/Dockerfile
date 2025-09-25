# Usa a imagem oficial do n8n como base
FROM n8nio/n8n:latest

# Define a pasta de trabalho dentro do container
WORKDIR /data

# Copia os arquivos do projeto (incluindo package.json, tsconfig.json, custom-nodes, etc.)
COPY . .

# Instala dependências e compila os custom nodes
RUN npm install && npm run build

# Garante que o n8n veja os custom nodes compilados
ENV N8N_CUSTOM_EXTENSIONS="/data/dist"

# Expõe a porta padrão
EXPOSE 5678

# Inicia o n8n
CMD ["n8n"]
