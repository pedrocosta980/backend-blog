# Backend 



### 🎩Tecnologias usadas

1. Fastify(com typescript)
2. Swagger e Scalar(documentação da API)
3. Zod(para entradas de dados da API)
4. Prisma com postgres dentro do docker
5. Redis e Bullmq(para cache e fila de notificações)
6. Biome(para formatação do código)
7. Bcrypt(para criptografia da senha)
8. Dotenv(conexão com o .env)

### 🛠 Estrutura do projeto


1. Rotas (Entrada e validação de dados)
2. Controllers(Pré-lógica e tratamento do retorno do service)
3. Services (Tratamento da lógica, tanto de cadastro quanto de négocio)
4. Repository (Conexão com o banco de dados, facilita muito a troca de banco de dados)
5. Utils (funções usadas em muitas partes do código)

🧩Logica do aplicativo

Fazer algo semelhante a um blog, onde há posts e comentários <br>
Se houver algum comentário em sua postagem, você recebe uma notificação do sistema
Deixando claro quem enviou o comentário e ao clicar, você é direcionado a postagem com o comentário

# 📍 Front-end em desenvolvimento 

