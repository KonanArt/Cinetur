# 📱 Cinetur — Mobile App

Aplicativo mobile de cinema construído com **React Native + Expo**.

## Stack
- **React Native + Expo** (~51)
- **React Navigation** — navegação entre telas (Stack + Bottom Tabs)
- **Axios** — cliente HTTP com interceptor JWT
- **Zustand** — gerenciamento de estado (autenticação)
- **expo-secure-store** — armazenamento seguro do token JWT
- **expo-sqlite** — banco local para ingressos (acesso offline)
- **date-fns** — formatação de datas

## Instalação

```bash
# 1. Instalar dependências
npm install

# 2. Instalar Expo CLI (se não tiver)
npm install -g expo-cli

# 3. Configurar URL da API
# Edite src/services/api.ts e ajuste API_BASE_URL:
# - Emulador Android: http://10.0.2.2:3000/api
# - Simulador iOS:    http://localhost:3000/api
# - Dispositivo físico: http://SEU_IP_LOCAL:3000/api

# 4. Iniciar
npx expo start
```

## Funcionalidades implementadas

### 🔐 Autenticação
- Login com e-mail e senha
- Cadastro de novo usuário
- Recuperação de senha com token
- JWT armazenado em SecureStore
- Logout com limpeza de dados

### 🎬 Filmes
- Listagem de filmes em cartaz
- Busca por título
- Detalhe do filme com sinopse, elenco e sessões

### 📅 Sessões
- Filtro por data (próximos 7 dias)
- Listagem por filme
- Horários, sala e idioma (DUB/LEG)

### 💺 Assentos
- Mapa visual da sala
- Cores: disponível / VIP / selecionado / ocupado
- Seleção múltipla de assentos

### 🍿 Lanches
- Cardápio com categorias (Combo, Comida, Bebida)
- Carrinho com adição/remoção de itens
- Cálculo de total em tempo real

### 💳 Pagamento
- PIX, Cartão de Crédito/Débito e Dinheiro
- Simulação de aprovação de pagamento
- Feedback imediato ao usuário

### 🎟️ Ingressos
- Listagem de todos os ingressos do usuário
- Comprovante com QR Code simulado
- Cancelamento de ingresso
- **Armazenamento local** com expo-sqlite
- **Modo offline** — ingressos confirmados acessíveis sem internet

### 👤 Perfil
- Visualização e edição de dados pessoais
- Logout com limpeza do banco local

## Estrutura de pastas

```
src/
├── screens/
│   ├── auth/
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   └── ForgotPasswordScreen.tsx
│   ├── movies/
│   │   ├── MoviesListScreen.tsx
│   │   └── MovieDetailScreen.tsx
│   ├── sessions/
│   │   ├── SessionsScreen.tsx
│   │   └── SeatSelectionScreen.tsx
│   ├── checkout/
│   │   ├── SnacksScreen.tsx
│   │   └── PaymentScreen.tsx
│   ├── tickets/
│   │   ├── MyTicketsScreen.tsx
│   │   └── TicketDetailScreen.tsx
│   └── profile/
│       └── ProfileScreen.tsx
├── services/
│   ├── api.ts         ← Axios + interceptor JWT
│   └── localDB.ts     ← expo-sqlite (DB Sync offline)
├── store/
│   └── useAuthStore.ts ← Zustand
├── navigation/
│   └── AppNavigator.tsx
├── types/
│   └── index.ts
└── utils/
    └── theme.ts
```
