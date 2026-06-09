# GPS Tracker Mobile

App móvil de seguimiento GPS en tiempo real con **React Native + Expo**. Incluye su propio servidor Socket.io. Funciona en **segundo plano**: compartes tu ubicación aunque la app esté minimizada o la pantalla bloqueada.

## Stack

- **App móvil:** React Native + Expo SDK 56
- **Mapa:** react-native-maps (Google Maps / Apple Maps)
- **GPS:** expo-location + expo-task-manager (background tracking)
- **Tiempo real:** Socket.io
- **Servidor:** Node.js + Express + Socket.io (incluido en el proyecto)

## Requisitos

- Node.js 18+
- Expo Go en tu celular ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
- PC y celular en la **misma red WiFi**

## Cómo ejecutar

### 1. Instalar dependencias

```bash
cd gps-tracker-mobile

# Dependencias de la app
npm install

# Dependencias del servidor
cd server && npm install && cd ..
```

### 2. Configurar la IP

Obtén la IP local de tu PC:

```bash
# Windows PowerShell
(Get-NetIPAddress | Where-Object { $_.AddressFamily -eq 'IPv4' -and $_.PrefixOrigin -eq 'Dhcp' }).IPAddress
```

Edita `src/constants.ts` con tu IP:

```ts
export const SOCKET_URL = 'http://192.168.0.12:3001'  // <-- Cambia por tu IP
```

### 3. Iniciar el servidor

```bash
npm run server
```

Esto levanta el servidor en `http://0.0.0.0:3001`.

> Asegúrate que el firewall permita conexiones en el puerto 3001.

### 4. Iniciar la app

```bash
npm start
```

Escanea el **código QR** con Expo Go en tu celular.

## Cómo probar

| Celular 1 (Enviar) | Celular 2 (Ver) |
|---|---|
| Presiona "Iniciar envío" | Presiona "Ver en mapa" |
| Concede permisos de ubicación | Ingresa el código del Celular 1 |
| Concede permisos de segundo plano | El mapa muestra el marcador 📍 |
| La ubicación se envía cada 5s incluso minimizado | Se actualiza solo en tiempo real |

## Funcionalidades

- GPS en **segundo plano** con notificación persistente
- Reconexión automática Socket.io
- Mapa interactivo con seguimiento automático
- Dark mode

## Estructura

```
gps-tracker-mobile/
├── App.tsx                    # Entrada principal
├── src/
│   ├── constants.ts           # IP del servidor
│   ├── screens/
│   │   ├── MenuScreen.tsx
│   │   ├── SenderScreen.tsx
│   │   └── TrackerScreen.tsx
│   └── services/
│       ├── socket.ts
│       └── location.ts
├── server/                    # Servidor (incluido)
│   └── src/
│       └── index.ts
└── README.md
```

## Licencia

MIT
