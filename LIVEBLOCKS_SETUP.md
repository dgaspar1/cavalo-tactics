# Configuração do Liveblocks

Para que o sistema de salas funcione corretamente, você precisa configurar o Liveblocks.

## 1. Obter a Chave Secreta

1. Acesse [https://liveblocks.io/dashboard/apikeys](https://liveblocks.io/dashboard/apikeys)
2. Faça login ou crie uma conta
3. Crie um novo projeto ou use um existente
4. Copie a **Secret Key** (chave secreta)

## 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto com:

```env
LIVEBLOCKS_SECRET_KEY=sua_chave_secreta_aqui
```

**Exemplo:**

```env
LIVEBLOCKS_SECRET_KEY=sk_live_1234567890abcdef...
```

## 3. Reiniciar o Servidor

Após configurar a variável de ambiente:

```bash
npm run dev
```

## 4. Verificar Funcionamento

1. Acesse a aplicação
2. Clique em "Nova Sala"
3. Preencha o nome da sala
4. Selecione o tipo (Pública ou Privada)
5. Clique em "Criar Sala"

Se tudo estiver configurado corretamente, você deve conseguir entrar na sala e usar o whiteboard colaborativo.

## Solução de Problemas

### Erro: "You have no access to this room"

- Verifique se a `LIVEBLOCKS_SECRET_KEY` está configurada corretamente
- Certifique-se de que reiniciou o servidor após configurar a variável
- Verifique se a chave é válida no dashboard do Liveblocks

### Erro: "Connection to websocket server closed"

- Verifique sua conexão com a internet
- Confirme se a chave secreta está correta
- Verifique se não há bloqueios de firewall

## Configuração de Produção

Para produção, considere implementar:

1. **Autenticação de usuários** real
2. **Controle de acesso** baseado em permissões
3. **Validação de salas** antes de permitir acesso
4. **Rate limiting** para evitar abuso

A configuração atual permite acesso a todas as salas para fins de demonstração.
