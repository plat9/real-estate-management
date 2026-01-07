export const environment = {
  production: true,
  api: {
    server: 'http://localhost:8000/',
    mapKey: 'DUK1E47O4y8mDfVufFee',
    googleAuthClientId: '884382769592-8ej4umqeg2n3qu54lttqk8qjs5nhkvou.apps.googleusercontent.com',
    webSocketUrl: 'ws://localhost:8000/websocket',
  },
  map: {
    tiles: {
      default: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      dark: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    },
  },
  features: {
    restrictedMode: false,
    restrictedHeading: 'مقيد',
    restrictedMessage: 'هذه الميزة معطلة حالياً في هذا الوضع.',
  },
};
