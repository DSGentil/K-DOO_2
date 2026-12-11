# K-DOO_2
Entrega preparada para um repositório novo. Não altera DSGentil/K-DOO.

## Prévia sem coleta
Os arquivos da landing ficam em `docs/` no branch `main`.
Em Settings → Pages, selecione Deploy from a branch → main → /docs.
A prévia é noindex e baixa o PDF local de 21 páginas, sem pedir e-mail. O PDF original permanece intacto.
Abra a amostra, teste o download em desktop e celular e confira que a URL pública mostra a versão certa.

## Lançamento com coleta
1. No Cloudflare, crie o banco D1 numa conta do responsável. Copie wrangler.toml.example para wrangler.toml, preencha o ID e aplique schema.sql (npx wrangler d1 execute k-doo-2-leads --remote --file=schema.sql).
2. Configure controle de frequência da rota de cadastro na Cloudflare antes de exposição pública. Publique a API (npx wrangler deploy) e aponte public/config.js para a URL HTTPS do Worker com /lead.
3. Antes de ativar, revise o aviso de privacidade, incluindo contato do titular e prazo de retenção. Não ative marketing com esses cadastros. Site de prévia mantém noindex; retire na versão aprovada e configure canonical com a URL final.
4. Teste um endereço fictício reservado, confira a linha na base e o download no navegador, teste falha indisponibilizando a base na configuração de teste e remova a linha de teste. O PDF é gratuito: o link estático pode ser compartilhado. Não publique exportações ou credenciais.
