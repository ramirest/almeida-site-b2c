# Guia de Deploy no Render.com

Este guia explica como fazer o deploy da Landing Page Almeida Decore Vidros no **Render.com** utilizando a opção **Web Service** (recomendada para Next.js para suportar otimização de imagens, SSR e cache avançado).

## Passo 1: Preparar o Repositório
Certifique-se de que o código está hospedado no GitHub, GitLab ou Bitbucket.
```bash
git add .
git commit -m "feat: versão inicial da landing page Almeida Decore"
git push origin main
```

## Passo 2: Criar o Web Service no Render
1. Acesse o dashboard do [Render](https://dashboard.render.com).
2. Clique em **New +** e selecione **Web Service**.
3. Conecte sua conta do GitHub/GitLab e selecione o repositório da `almeida-site-b2c`.

## Passo 3: Configurar o Web Service
Preencha as configurações do serviço com os seguintes valores:

- **Name**: `almeida-decore` (ou o nome da sua preferência)
- **Region**: Selecione a região mais próxima (ex: Ohio, USA)
- **Branch**: `main`
- **Root Directory**: Deixe em branco (ou `./` se o repositório for apenas esta pasta)
- **Runtime**: `Node`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`

## Passo 4: Variáveis de Ambiente (Opcional)
Se precisar de alguma variável de ambiente futuramente, adicione na seção "Environment Variables", caso contrário pode pular esta etapa.

## Passo 5: Iniciar o Deploy
1. Clique no botão **Create Web Service**.
2. O Render começará a instalar as dependências, criar o build de produção (`npm run build`) e iniciar o servidor (`npm start`).
3. Após alguns minutos, você verá a mensagem "Live" acompanhada de um link verde (ex: `https://almeida-decore.onrender.com`).

Pronto! Seu site estará no ar com excelente performance e SEO.
