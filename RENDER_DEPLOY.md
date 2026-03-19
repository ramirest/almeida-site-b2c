# Guia de Deploy no Render.com (Static Site + Blueprint)

Este repositório está configurado para ser implantado no **Render.com** como um **Site Estático (Static Site)**, utilizando o recurso de **Blueprint (Infrastructure as Code)**. Isso oferece a hospedagem mais simples, rápida e gratuita para a Landing Page.

A configuração de Blueprint já se encontra no arquivo `render.yaml` na raiz do projeto. O Next.js também já está configurado para gerar arquivos estáticos na pasta `out/` no arquivo `next.config.ts`.

## Passo 1: Preparar o Repositório
Certifique-se de que todas as alterações (incluindo o `render.yaml`) estão commitadas e no GitHub/GitLab.
```bash
git add .
git commit -m "feat: setup render blueprint and static site export"
git push origin main
```

## Passo 2: Criar o Blueprint no Render
1. Acesse o dashboard do [Render](https://dashboard.render.com).
2. Clique no link superior **Blueprints** e, em seguida, **New Blueprint Instance**.
3. Conecte sua conta do GitHub/GitLab e selecione este repositório (`almeida-site-b2c`).
4. Clique em **Aplicar** ou **Connect**.

## Passo 3: Deploy Automático
O Render irá detectar automaticamente o arquivo `render.yaml`. Ele configurará o serviço como um **Static Site**, e fará o seguinte:
- **Build Command**: `npm install && npm run build` (que gerará a pasta `/out` graças ao Next config).
- **Publish Directory**: `./out`

Ao terminar o processo de build, a URL pública (ex: `https://almeida-site-b2c.onrender.com`) estará pronta e as próximas atualizações enviadas para a branch `main` serão implantadas automaticamente.
