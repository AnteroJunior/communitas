# Communitas

[![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?logo=react&logoColor=white)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Expo Router](https://img.shields.io/badge/Expo%20Router-File--Based%20Routing-000020?logo=expo&logoColor=white)](https://docs.expo.dev/router/introduction/)
[![Lint](https://img.shields.io/badge/Lint-ESLint-4B32C3?logo=eslint&logoColor=white)](https://eslint.org/)

Aplicativo mobile (Expo + React Native) para comunidade universitaria, com autenticacao, feed de publicacoes, grupos, eventos e perfil de usuario.

## Visao Geral

O projeto utiliza:

- Expo Router com roteamento baseado em arquivos
- Firebase Authentication para login/cadastro/recuperacao de senha
- Cloud Firestore para dados de usuarios, posts, comentarios, grupos e eventos
- React Hook Form + Zod para validacao de formularios
- Tempo real com onSnapshot (feed, grupos, eventos e detalhes)

## Funcionalidades

- Autenticacao:
  - Login
  - Criacao de conta
  - Recuperacao de senha
- Feed:
  - Criar publicacao com imagem
  - Curtir publicacoes
  - Comentar em publicacoes
- Grupos:
  - Criar grupo
  - Ver detalhes do grupo
  - Publicacoes por grupo
- Eventos:
  - Criar evento
  - Listar eventos
  - Ver detalhe do evento
  - Confirmar/cancelar presenca
  - Vinculo automatico do criador como dono e participante
- Perfil:
  - Edicao de dados do usuario
  - Atualizacao de avatar

## Stack Tecnica

- React Native 0.81
- Expo SDK 54
- TypeScript (strict)
- Expo Router
- Firebase (Auth + Firestore)
- React Hook Form
- Zod
- Expo Image Picker

## Estrutura de Rotas

Rotas publicas:

- / -> login
- /create-account -> cadastro
- /forgot-password -> recuperacao de senha

Rotas autenticadas (tabs):

- /(tabs) -> inicio/feed
- /(tabs)/groups -> grupos
- /(tabs)/events -> eventos
- /(tabs)/profile -> perfil

Sub-rotas importantes:

- /(tabs)/groups/create-group
- /(tabs)/groups/[groupId]
- /(tabs)/events/create-event
- /(tabs)/events/[eventId]

## Arquitetura (Resumo)

- app/: telas e navegacao
- components/: componentes reutilizaveis de UI e formularios
- helpers/: regras de negocio e operacoes com Firebase
- schemas/: validacoes Zod
- context/: estado de sessao do usuario
- interfaces/: contratos TypeScript
- styles/: estilos globais

Padrao adotado:

- Tela organiza layout e navegacao
- Componente concentra interacao de formulario
- Helper executa escrita/leitura no Firebase
- Schema valida payload antes de persistir

## Modelo de Dados (Firestore)

Colecoes principais:

- users
- posts
- posts/{postId}/comments
- groups
- events

Campos recorrentes:

- createdAt (Date/Timestamp)
- creatorId/authorId
- listas de relacionamento via array (ex: joinedEvents, createdGroups)

## Upload de Imagens

Atualmente o projeto utiliza upload em Base64 (data URL) e persiste a string no Firestore.

Observacoes:

- Nao depende de Firebase Storage no fluxo atual.
- Esta estrategia facilita desenvolvimento inicial, mas pode aumentar custo de leitura/escrita e tamanho dos documentos.

## Regras de Seguranca Firebase

Arquivo de regras:

- firestore.rules

Resumo das regras atuais:

- Usuario autenticado pode ler dados protegidos
- Usuario autenticado pode criar/atualizar posts, grupos e eventos
- Documento de usuario so pode ser criado/atualizado pelo proprio usuario

Para publicar regras:

1. Acesse Firebase Console
2. Firestore Database -> Rules
3. Cole o conteudo de firestore.rules
4. Publique

Guia rapido adicional:

- FIREBASE_RULES_DEPLOY.md

## Configuracao do Projeto

### 1) Pre-requisitos

- Node.js 18+
- npm
- Expo Go no celular (opcional) ou emulador Android/iOS

### 2) Instalar dependencias

```bash
npm install
```

### 3) Configurar Firebase

1. Crie seu projeto no Firebase Console
2. Habilite Authentication (Email/Senha)
3. Habilite Cloud Firestore
4. Copie o arquivo config/firebase.example.ts para config/firebase.ts
5. Preencha as credenciais do seu projeto

### 4) Executar aplicacao

```bash
npm run start
```

Atalhos uteis:

- npm run android
- npm run ios
- npm run web

### 5) Lint

```bash
npm run lint
```

## Scripts

- npm run start: inicia Expo
- npm run android: abre no Android
- npm run ios: abre no iOS
- npm run web: abre no navegador
- npm run lint: executa lint
- npm run reset-project: reseta base inicial do Expo

## Fluxo de Autenticacao

O controle de acesso acontece no layout raiz com Stack.Protected:

- sem usuario: acessa login/cadastro/recuperacao
- com usuario: acessa tabs protegidas

Fonte principal:

- app/\_layout.tsx
- context/user-context.tsx

## Contribuicao

Sugestao de fluxo:

1. Crie branch de feature
2. Implemente com tipagem forte e validacao por schema
3. Rode lint
4. Abra PR com resumo tecnico e evidencias

## Roadmap Tecnico Sugerido

- Migrar imagens para Storage com URLs externas e limpeza de Base64 legado
- Endurecer regras de seguranca para producao (ownership por documento e papeis)
- Adicionar testes automatizados (unitarios e integracao)
- Melhorar observabilidade de erros (tracking e logs)

## Licenca

Definir licenca do projeto (ex: MIT) antes de publicacao externa.
