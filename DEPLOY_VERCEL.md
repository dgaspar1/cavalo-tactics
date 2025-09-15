# Guia de Deploy no Vercel - Cavalo Tactics v3

Este guia explica como fazer o deploy da aplicação Next.js com Liveblocks no Vercel.

## 📋 Pré-requisitos

1. **Conta no Vercel**: [vercel.com](https://vercel.com)
2. **Conta no Liveblocks**: [liveblocks.io](https://liveblocks.io)
3. **Repositório no GitHub** com o código da aplicação

## 🔧 Configuração do Liveblocks

### 1. Obter as Chaves do Liveblocks

1. Acesse o [Dashboard do Liveblocks](https://liveblocks.io/dashboard)
2. Crie um novo projeto ou use um existente
3. Vá para **Settings** > **API Keys**
4. Copie as seguintes chaves:
   - **Secret Key** (para autenticação no servidor)
   - **Public Key** (para o cliente)

### 2. Configurar as Chaves no Projeto

Crie um arquivo `.env.local` na raiz do projeto:

```bash
# .env.local
LIVEBLOCKS_SECRET_KEY=sk_live_xxxxxxxxxxxxxxxxxxxxxxxx
LIVEBLOCKS_PUBLIC_KEY=pk_live_xxxxxxxxxxxxxxxxxxxxxxxx
```

## 🚀 Deploy no Vercel

### 1. Preparar o Repositório

1. **Commit e push** de todas as alterações:

   ```bash
   git add .
   git commit -m "Preparar para deploy no Vercel"
   git push origin main
   ```

2. **Verificar se o build funciona localmente**:
   ```bash
   npm run build
   ```

### 2. Conectar com a Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em **"New Project"**
3. **Importe o repositório** do GitHub
4. A Vercel detectará automaticamente que é um projeto Next.js

### 3. Configurar Variáveis de Ambiente

No painel da Vercel:

1. Vá para **Settings** > **Environment Variables**
2. Adicione as seguintes variáveis:

| Nome                    | Valor                              | Ambiente                         |
| ----------------------- | ---------------------------------- | -------------------------------- |
| `LIVEBLOCKS_SECRET_KEY` | `sk_live_xxxxxxxxxxxxxxxxxxxxxxxx` | Production, Preview, Development |
| `LIVEBLOCKS_PUBLIC_KEY` | `pk_live_xxxxxxxxxxxxxxxxxxxxxxxx` | Production, Preview, Development |

### 4. Configurações do Projeto

1. **Framework Preset**: Next.js (detectado automaticamente)
2. **Root Directory**: `./` (raiz do projeto)
3. **Build Command**: `npm run build` (padrão)
4. **Output Directory**: `.next` (padrão)
5. **Install Command**: `npm install` (padrão)

### 5. Deploy

1. Clique em **"Deploy"**
2. Aguarde o processo de build (2-3 minutos)
3. Sua aplicação estará disponível em uma URL como: `https://seu-projeto.vercel.app`

## 🔍 Verificações Pós-Deploy

### 1. Testar Funcionalidades

- [ ] Aplicação carrega corretamente
- [ ] Lista de salas é exibida
- [ ] Criação de nova sala funciona
- [ ] Entrada em sala existente funciona
- [ ] Whiteboard colaborativo funciona
- [ ] Múltiplos usuários podem colaborar

### 2. Verificar Logs

1. No painel da Vercel, vá para **Functions** > **View Function Logs**
2. Verifique se não há erros relacionados ao Liveblocks

### 3. Testar em Produção

1. Abra a aplicação em duas abas diferentes
2. Crie uma sala em uma aba
3. Entre na mesma sala na outra aba
4. Teste o desenho colaborativo

## 🛠️ Solução de Problemas

### Erro: "You have no access to this room"

**Causa**: Configuração incorreta das chaves do Liveblocks

**Solução**:

1. Verifique se `LIVEBLOCKS_SECRET_KEY` está correta
2. Verifique se `LIVEBLOCKS_PUBLIC_KEY` está correta
3. Certifique-se de que as chaves são de **produção** (não desenvolvimento)

### Erro: "Failed to fetch"

**Causa**: Problema de CORS ou configuração de API

**Solução**:

1. Verifique se o arquivo `next.config.js` existe e está configurado
2. Verifique se a API route `/api/liveblocks-auth` está funcionando

### Erro de Build

**Causa**: Dependências ou configurações incorretas

**Solução**:

1. Verifique se todas as dependências estão no `package.json`
2. Execute `npm run build` localmente para identificar erros
3. Verifique se não há imports quebrados

## 📝 Configurações Adicionais

### Domínio Customizado (Opcional)

1. No painel da Vercel, vá para **Settings** > **Domains**
2. Adicione seu domínio personalizado
3. Configure os registros DNS conforme instruído

### Configurações de Performance

1. **Settings** > **General** > **Functions**
2. Configure a região mais próxima dos seus usuários
3. Ajuste o timeout se necessário

## 🔄 Atualizações Futuras

Para atualizar a aplicação:

1. Faça as alterações no código
2. Commit e push para o GitHub
3. A Vercel fará o deploy automático

```bash
git add .
git commit -m "Atualização da aplicação"
git push origin main
```

## 📞 Suporte

- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **Liveblocks**: [liveblocks.io/docs](https://liveblocks.io/docs)
- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)

---

✅ **Deploy Concluído!** Sua aplicação colaborativa está no ar!
