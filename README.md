# Heitor TCK - Website Oficial

Website oficial do streamer Heitor TCK, membro da Cloud9.

## 🚀 Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones

## 📦 Instalação

1. Clone o repositório
2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e adicione suas credenciais da Twitch API.

## 🔑 Configuração da Twitch API

Para habilitar a verificação de status ao vivo:

1. Acesse [Twitch Developer Console](https://dev.twitch.tv/console/apps)
2. Faça login com sua conta Twitch
3. Clique em "Register Your Application"
4. Preencha:
   - **Name**: Nome da aplicação (ex: "TCK Website")
   - **OAuth Redirect URLs**: `http://localhost:3000` (para desenvolvimento)
   - **Category**: Website
5. Clique em "Create"
6. Copie o **Client ID** e gere um **Client Secret**
7. Adicione no arquivo `.env`:

```env
TWITCH_CLIENT_ID=seu_client_id_aqui
TWITCH_CLIENT_SECRET=seu_client_secret_aqui
TWITCH_USERNAME=tck10
```

## 🏃 Executando

### Desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

### Produção

```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
├── app/
│   ├── api/
│   │   └── twitch/
│   │       └── status/
│   │           └── route.ts    # API route para verificar status Twitch
│   ├── globals.css              # Estilos globais
│   ├── layout.tsx               # Layout principal
│   ├── page.tsx                 # Página principal
│   └── sitemap.ts               # Sitemap gerado automaticamente
├── components/
│   ├── LiveStatus.tsx           # Componente de status ao vivo
│   ├── MobileMenu.tsx           # Menu mobile responsivo
│   └── SocialIcon.tsx           # Ícone de rede social
├── public/                      # Arquivos estáticos
│   ├── cloud9.png               # Logo Cloud9
│   ├── bonoxs.jpg               # Logo Bonoxs
│   ├── growthlogo.png           # Logo Growth
│   ├── tck-chamber.mp4          # Vídeo de apresentação
│   └── robots.txt               # Robots.txt
└── .env.example                 # Exemplo de variáveis de ambiente
```

## ✨ Funcionalidades

- ✅ Design responsivo e moderno
- ✅ Integração com Twitch API (status ao vivo)
- ✅ SEO otimizado (Open Graph, Twitter Cards)
- ✅ Acessibilidade (ARIA labels, navegação por teclado)
- ✅ Menu mobile responsivo
- ✅ Scroll suave entre seções
- ✅ Indicador de seção ativa
- ✅ Loading states
- ✅ Sitemap automático

## 🔧 Melhorias Futuras

- [ ] Integração com YouTube API (último vídeo)
- [ ] Integração com Twitch API (clipes recentes)
- [ ] Analytics (Google Analytics)
- [ ] Newsletter/Formulário de contato
- [ ] Testes automatizados

## 📝 Licença

Todos os direitos reservados © Heitor TCK • Cloud9

