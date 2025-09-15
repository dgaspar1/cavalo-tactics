# 🧪 Guia de Testes - Sistema Híbrido

Este guia explica como testar o sistema híbrido implementado:

- **SQLite** para gerenciar a lista de salas
- **Liveblocks** para colaboração em tempo real dentro das salas

## 🏗️ **Arquitetura Implementada**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   API + SQLite  │    │   Liveblocks    │
│                 │    │                 │    │                 │
│ Lista de Salas  │◄──►│ /api/rooms      │    │                 │
│                 │    │                 │    │                 │
│ Whiteboard      │◄───┼─────────────────┼───►│ Colaboração     │
│ (dentro da sala)│    │                 │    │ em Tempo Real   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 **Como Testar**

### 1. **Iniciar o Servidor de Desenvolvimento**

```bash
npm run dev
```

O servidor iniciará em `http://localhost:3000`

### 2. **Testar Criação de Salas**

1. **Abra o navegador** em `http://localhost:3000`
2. **Clique em "Nova Sala"**
3. **Preencha o formulário:**
   - Nome da sala: `"Teste de Colaboração"`
   - Tipo: `Pública` ou `Privada`
4. **Clique em "Criar Sala"**

**✅ Resultado esperado:**

- Sala aparece na lista
- Dados são salvos no SQLite (`rooms.sqlite`)
- Você entra automaticamente na sala

### 3. **Testar Persistência (SQLite)**

1. **Crie algumas salas**
2. **Pare o servidor** (`Ctrl+C`)
3. **Reinicie o servidor** (`npm run dev`)
4. **Recarregue a página**

**✅ Resultado esperado:**

- Todas as salas criadas ainda aparecem na lista
- Dados persistem entre reinicializações

### 4. **Testar Colaboração Multi-Usuário**

1. **Crie uma sala pública**
2. **Abra uma segunda guia** (ou navegador anônimo)
3. **Acesse `http://localhost:3000`**
4. **Entre na mesma sala** clicando nela
5. **Desenhe em uma guia** e veja aparecer na outra

**✅ Resultado esperado:**

- Desenhos aparecem em tempo real nas duas guias
- Cursores de outros usuários são visíveis
- Colaboração funciona perfeitamente

### 5. **Testar entre Diferentes Dispositivos**

1. **Encontre o IP da sua máquina:**

   ```bash
   ipconfig  # Windows
   ifconfig  # Mac/Linux
   ```

2. **Acesse de outro dispositivo:**
   `http://SEU_IP:3000`

3. **Entre na mesma sala** e teste a colaboração

**✅ Resultado esperado:**

- Salas aparecem em todos os dispositivos
- Colaboração funciona entre dispositivos diferentes

## 🗄️ **Verificar Banco de Dados**

O arquivo `rooms.sqlite` é criado automaticamente na raiz do projeto.

**Para visualizar os dados:**

```bash
# Instalar SQLite CLI (se não tiver)
# Windows: baixar de https://sqlite.org/download.html
# Mac: brew install sqlite
# Linux: apt-get install sqlite3

# Abrir o banco
sqlite3 rooms.sqlite

# Ver todas as salas
SELECT * FROM rooms;

# Ver salas ativas
SELECT * FROM rooms WHERE is_active = 1;

# Sair
.quit
```

## 🔄 **API Endpoints Disponíveis**

### **GET /api/rooms**

Lista todas as salas ativas

```bash
curl http://localhost:3000/api/rooms
```

### **POST /api/rooms**

Cria uma nova sala

```bash
curl -X POST http://localhost:3000/api/rooms \
  -H "Content-Type: application/json" \
  -d '{"name": "Sala de Teste", "type": "public"}'
```

### **PUT /api/rooms**

Atualiza uma sala

```bash
curl -X PUT http://localhost:3000/api/rooms \
  -H "Content-Type: application/json" \
  -d '{"roomId": "ROOM_ID", "updates": {"participantCount": 2}}'
```

### **DELETE /api/rooms?roomId=ROOM_ID**

Deleta uma sala

```bash
curl -X DELETE "http://localhost:3000/api/rooms?roomId=ROOM_ID"
```

## 🧪 **Cenários de Teste**

### **Teste 1: Múltiplos Usuários**

- [ ] Criar sala pública
- [ ] Abrir em 3 guias diferentes
- [ ] Desenhar simultaneamente
- [ ] Verificar sincronização

### **Teste 2: Persistência**

- [ ] Criar 5 salas
- [ ] Reiniciar servidor
- [ ] Verificar se salas persistem

### **Teste 3: Cleanup Automático**

- [ ] Criar sala
- [ ] Aguardar 1 hora (ou modificar código para 1 minuto)
- [ ] Verificar se sala inativa é removida

### **Teste 4: Tipos de Sala**

- [ ] Criar salas públicas e privadas
- [ ] Verificar diferenciação na interface

### **Teste 5: Performance**

- [ ] Criar 20+ salas
- [ ] Verificar performance da lista
- [ ] Testar colaboração com múltiplos elementos

## 🐛 **Solução de Problemas**

### **Erro: "Cannot find module 'sqlite3'"**

```bash
npm install sqlite3 sqlite
```

### **Erro: "Database locked"**

- Feche todas as conexões SQLite
- Reinicie o servidor

### **Erro: "Liveblocks connection failed"**

- Verifique se `LIVEBLOCKS_SECRET_KEY` está configurada
- Consulte `DEPLOY_VERCEL.md` para configuração

### **Salas não aparecem**

- Verifique se a API está respondendo: `curl http://localhost:3000/api/rooms`
- Verifique o console do navegador para erros

## 📊 **Logs e Monitoramento**

O sistema gera logs úteis:

```
Database initialized at: /path/to/rooms.sqlite
[API] Nova sala criada: cavalo-tactics-1234567890
[API] Sala atualizada: participant_count = 2
```

## 🎯 **Próximos Passos**

Após os testes locais:

1. **Deploy no Vercel** (consulte `DEPLOY_VERCEL.md`)
2. **Configurar banco de produção** (PostgreSQL, MySQL)
3. **Implementar autenticação real**
4. **Adicionar websockets para atualizações da lista**

---

✅ **Sistema testado e funcionando!** Agora você tem uma base sólida para desenvolvimento colaborativo.
