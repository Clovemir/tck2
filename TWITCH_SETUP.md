# 🔑 Guia de Configuração da Twitch API

## Passo a Passo para Integração Real

### 1. Criar Aplicação no Twitch Developer Console

1. Acesse: https://dev.twitch.tv/console/apps
2. Faça login com sua conta Twitch
3. Clique em **"Register Your Application"** ou **"Create"**

### 2. Preencher Informações da Aplicação

- **Name**: `TCK Website` (ou qualquer nome)
- **OAuth Redirect URLs**: 
  - Para desenvolvimento: `http://localhost:3000`
  - Para produção: `https://seudominio.com`
- **Category**: Selecione **"Website"**
- Clique em **"Create"**

### 3. Obter Credenciais

Após criar a aplicação, você verá:
- **Client ID**: Copie este valor
- **Client Secret**: Clique em **"New Secret"** para gerar (aparece apenas uma vez!)

### 4. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
TWITCH_CLIENT_ID=seu_client_id_aqui
TWITCH_CLIENT_SECRET=seu_client_secret_aqui
TWITCH_USERNAME=tck10
```

**⚠️ IMPORTANTE:**
- Nunca commite o arquivo `.env.local` no Git
- O arquivo `.env.local` já está no `.gitignore`
- Use `.env.local` para desenvolvimento local
- Use variáveis de ambiente do seu provedor de hospedagem para produção

### 5. Testar a Integração

1. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

2. Acesse: http://localhost:3000
3. Verifique se o status da live está sendo atualizado corretamente

### 6. Deploy em Produção

#### Vercel
1. Vá em **Settings** → **Environment Variables**
2. Adicione as três variáveis:
   - `TWITCH_CLIENT_ID`
   - `TWITCH_CLIENT_SECRET`
   - `TWITCH_USERNAME`

#### Netlify
1. Vá em **Site settings** → **Environment variables**
2. Adicione as três variáveis

#### Outros Provedores
Configure as variáveis de ambiente conforme a documentação do seu provedor.

## 🔒 Segurança

- ✅ As credenciais ficam apenas no servidor (API Route)
- ✅ O Client Secret nunca é exposto ao cliente
- ✅ A API route usa cache de 60 segundos para reduzir requisições
- ✅ Rate limiting da Twitch: ~800 requisições/minuto (suficiente para o uso)

## 📊 Como Funciona

1. O componente `LiveStatus` faz uma requisição para `/api/twitch/status`
2. A API route (`app/api/twitch/status/route.ts`):
   - Obtém um token OAuth da Twitch
   - Busca o `user_id` do streamer pelo username
   - Verifica se há uma stream ativa
   - Retorna o status (ao vivo ou offline)
3. O componente atualiza a cada 30 segundos automaticamente
## 🐛 Troubleshooting

### Erro: "Twitch API não configurada"
- Verifique se o arquivo `.env.local` existe
- Verifique se as variáveis estão corretas
- Reinicie o servidor após criar/editar `.env.local`

### Erro: "Failed to get Twitch token"
- Verifique se o Client ID e Client Secret estão corretos
- Verifique se não há espaços extras nas variáveis

### Status não atualiza
- Verifique o console do navegador para erros
- Verifique os logs do servidor
- A API atualiza a cada 30 segundos (não é instantâneo)

### Rate Limit Exceeded
- A API route usa cache de 60 segundos
- O componente atualiza a cada 30 segundos
- Isso resulta em ~2 requisições/minuto (bem abaixo do limite)

## 📚 Documentação da Twitch API

- [Twitch API Reference](https://dev.twitch.tv/docs/api/)
- [Helix API - Streams](https://dev.twitch.tv/docs/api/reference#get-streams)
- [OAuth Client Credentials](https://dev.twitch.tv/docs/authentication/getting-tokens-oauth#oauth-client-credentials-flow)

