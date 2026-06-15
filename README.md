# Care Plus Mobile - Sprint 4

Aplicativo Expo/React Native em TypeScript para a Sprint 4 de Mobile Development and IoT. O app monitora sinais preventivos de bem-estar em tempo real, consome um servidor WebSocket que simula um dispositivo IoT e integra APIs nativas do dispositivo.

## Integrantes

- Vinicius Issa Gois - RM553814
- Vinicius Caetano - RM552904
- Gustavo Manganeli Felex - RM554242
- Gustavo Bonani - RM553493
- Wesley Leopoldino - RM553496

## O que foi implementado

- Comunicacao em tempo real via WebSocket (`ws://localhost:8080`), com eventos recebidos atualizando a UI automaticamente.
- Simulador IoT local (`server/iot-simulator.js`) que envia frequencia cardiaca, indice de stress, temperatura e passos.
- API nativa de localizacao com `expo-location`, solicitando permissao e tratando recusa.
- Compartilhamento nativo com `Share.share`.
- Login funcional com validacao e sessao salva em `expo-secure-store`.
- Historico local de leituras salvo em `AsyncStorage`.
- Tres telas funcionais: Login, Ao vivo, Historico e Ajustes.
- Estados de loading, vazio, erro e sucesso nas telas.
- TypeScript strict, interfaces, enums e pastas separadas por responsabilidade.

## Como executar

Instale as dependencias:

```bash
npm install
```

Inicie o simulador IoT em um terminal:

```bash
npm run iot:server
```

Inicie o app em outro terminal:

```bash
npm run start
```

Abra pelo Expo Go ou emulador Android/iOS.

## Observacao sobre localhost no celular

Em emulador iOS, `ws://localhost:8080` costuma funcionar. Em Android ou celular fisico, substitua `WS_URL` em `src/screens/MonitorScreen.tsx` pelo IP da sua maquina na rede, por exemplo:

```ts
const WS_URL = "ws://192.168.0.10:8080";
```

Se o servidor nao estiver disponivel, o app entra em simulacao local automaticamente para demonstrar o fluxo em tempo real.

## Permissoes

O app solicita localizacao em primeiro plano para contextualizar alertas preventivos. A permissao esta declarada em `app.json`:

- iOS: `NSLocationWhenInUseUsageDescription`
- Android: `ACCESS_COARSE_LOCATION` e `ACCESS_FINE_LOCATION`

Quando a permissao e negada, a tela mostra uma mensagem de erro e mantem o restante do app funcional.

## Seguranca

- Dados sensiveis de sessao ficam no `expo-secure-store`.
- Leituras de sensores, consideradas dados demonstrativos nao sensiveis neste prototipo, ficam no `AsyncStorage`.
- Nenhuma credencial, token real ou chave externa foi incluida no codigo.

## Evidencias para o video

1. Abrir o app e fazer login com `aluno@careplus.com` e senha `sprint4`.
2. Mostrar a tela Ao vivo recebendo leituras automaticamente.
3. Parar o servidor WebSocket e mostrar o fallback de simulacao local.
4. Tocar em `Usar localizacao` e aceitar ou negar a permissao.
5. Tocar em `Compartilhar` para abrir a share sheet nativa.
6. Abrir a tela Historico e mostrar as leituras persistidas.
7. Abrir Ajustes e mostrar o checklist da Sprint 4.

## Estrutura

```text
src/
  components/
  navigation/
  screens/
  services/
  types/
server/
  iot-simulator.js
```

## Checklist da Sprint 4

- Comunicacao em tempo real: WebSocket com eventos e atualizacao automatica da UI.
- Funcionalidade nativa: localizacao com permissao e compartilhamento nativo.
- Integracao IoT: simulador de sensor via WebSocket e fallback local.
- UI/UX e seguranca: estados de tela, design responsivo, SecureStore e ausencia de credenciais.
- Documentacao: instrucoes de execucao, permissoes, protocolo e roteiro de video.
