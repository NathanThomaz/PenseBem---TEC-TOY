# Pense Bem - Aplicativo de Quiz Interativo

Aplicativo de quiz educacional desenvolvido em React Native com Expo, baseado no livro "Pense Bem - Toy Story".

## 📋 Sobre o Projeto

O Pense Bem é um aplicativo interativo que apresenta 6 programas de perguntas, cada um com 30 questões sobre o universo Toy Story. O sistema implementa pontuação baseada em tentativas, incentivando o aprendizado através da repetição.

### Sistema de Pontuação

- **1ª tentativa correta**: 3 pontos
- **2ª tentativa correta**: 2 pontos  
- **3ª tentativa correta**: 1 ponto
- **Erro nas 3 tentativas**: 0 pontos

## ✨ Funcionalidades

- ✅ 6 programas diferentes (111 a 116)
- ✅ 30 perguntas por programa
- ✅ Sistema de 3 tentativas por pergunta
- ✅ Feedback visual em tempo real (CORRETO/INCORRETO)
- ✅ Botões coloridos para respostas (A/B/C/D)
- ✅ Tela de seleção de programa com códigos de acesso
- ✅ Navegação por teclado (ENTER para confirmar)
- ✅ Tela de resultado com estatísticas completas
- ✅ Interface otimizada para dispositivos móveis
- ✅ Opção de reiniciar o jogo a qualquer momento

## 🚀 Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo SDK 54** - Plataforma de desenvolvimento
- **JavaScript** - Linguagem de programação
- **React Hooks** - Gerenciamento de estado

## 📦 Pré-requisitos

Antes de começar, você precisa ter instalado:

- **Node.js** (versão 14 ou superior)
- **npm** ou **yarn**
- **Expo CLI** (será instalado automaticamente)

## 🔧 Como Instalar

1. **Navegue até o diretório do projeto:**
   ```bash
   cd PenseBemApp
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

## ▶️ Como Usar o Aplicativo

### Opção 1: Executar no Navegador (Web)

```bash
npm run web
```

O aplicativo abrirá automaticamente em `http://localhost:8081`

### Opção 2: Executar no Celular com Expo Go

1. **Instale o aplicativo Expo Go:**
   - [Android - Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Inicie o servidor:**
   ```bash
   npm start
   ```

3. **Escaneie o QR Code:**
   - **Android**: Use o app Expo Go para escanear
   - **iOS**: Use a câmera do iPhone para escanear

### Opção 3: Executar em Emulador

**Android:**
```bash
npm run android
```

**iOS (somente macOS):**
```bash
npm run ios
```

## 🎮 Instruções de Jogo

### 1. Selecionando um Programa

Ao iniciar o aplicativo, você verá a tela de seleção:

- **Opção A**: Clique em um dos números (1 a 6) e pressione ENTER
- **Opção B**: Digite o código do programa (111 a 116) e pressione ENTER

**Códigos dos Programas:**
- Programa 1 = 111 (Toy Story: um marco)
- Programa 2 = 112 (O desenho animado)
- Programa 3 = 113 (Entra em cena o computador)
- Programa 4 = 114 (A hora dos brinquedos)
- Programa 5 = 115 (O defensor das galáxias)
- Programa 6 = 116 (Programa de Revisão)

### 2. Respondendo as Perguntas

1. Leia a pergunta no quadro branco
2. Clique em uma das opções coloridas (A, B, C ou D)
3. Aguarde o feedback (CORRETO ou INCORRETO)
4. Se errar, você tem mais 2 tentativas
5. Após 3 tentativas ou acerto, avança para a próxima pergunta

### 3. Navegação

- **Voltar ao Menu**: Botão no canto superior esquerdo
- **Reiniciar Jogo**: Botão cinza abaixo das opções
- **Tecla ENTER**: Confirma seleção de programa

### 4. Visualizando Resultados

Ao completar as 30 perguntas:
- Veja sua pontuação total
- Confira a porcentagem de acerto
- Veja estatísticas detalhadas
- Escolha reiniciar ou voltar ao menu

## 📊 Pontuação

- **Pontuação Máxima por Programa**: 90 pontos (30 × 3)
- **Pontuação Mínima**: 0 pontos
- **Percentual**: Calculado automaticamente

## 📁 Estrutura do Projeto

```
PenseBemApp/
├── components/
│   ├── ProgramSelection.js    # Tela de seleção de programas
│   └── QuizScreen.js          # Tela principal do quiz
├── data/
│   ├── programa1.json         # 30 questões do programa 1
│   ├── programa2.json         # 30 questões do programa 2
│   ├── programa3.json         # 30 questões do programa 3
│   ├── programa4.json         # 30 questões do programa 4
│   ├── programa5.json         # 30 questões do programa 5
│   └── programa6.json         # 30 questões do programa 6
├── App.js                     # Componente raiz
├── package.json              # Dependências
└── README.md                 # Este arquivo
```

## 🎨 Cores das Opções

- **Opção A**: Vermelho (#FF0000)
- **Opção B**: Amarelo (#FFFF00)
- **Opção C**: Azul (#0000FF)
- **Opção D**: Verde (#008000)

## 🔧 Personalização

### Adicionar/Editar Perguntas

Edite os arquivos JSON em `data/`:

```json
[
  {
    "id": 1,
    "question": "Sua pergunta aqui?",
    "options": [
      "Opção A",
      "Opção B", 
      "Opção C",
      "Opção D"
    ],
    "answer": "A"
  }
]
```

**Importante:**
- Mantenha exatamente 30 perguntas por arquivo
- A resposta deve ser "A", "B", "C" ou "D"
- O campo `id` deve ser sequencial (1 a 30)

## 🐛 Solução de Problemas

### Erro ao iniciar o servidor:
```bash
npm install
npx expo start --clear
```

### Porta já em uso:
```bash
npx expo start --port 19001
```

### Cache do Metro Bundler:
```bash
npx expo start --clear
```

### Limpar completamente e reinstalar:
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

## 🖥️ Requisitos de Sistema

### Para Desenvolvimento:
- Windows 10/11, macOS 10.15+, ou Linux
- 4GB RAM mínimo
- Node.js 14+

### Para Uso no Celular:
- Android 5.0+ ou iOS 13+
- App Expo Go instalado
- Conexão com mesma rede Wi-Fi do computador

## 📱 Otimizações Mobile

O aplicativo foi otimizado para uso em dispositivos móveis:
- Botões com tamanho mínimo de toque (85x75px)
- SafeAreaView para respeitar notch e bordas
- KeyboardAvoidingView para campos de texto
- Feedback visual em tempo real
- Interface responsiva

## 👨‍💻 Autor

- Nathan Thomaz Quintanilha

---

**Versão**: 2.0.0  
**Última Atualização**: Novembro 2025  
**Plataformas**: Web, Android, iOS
