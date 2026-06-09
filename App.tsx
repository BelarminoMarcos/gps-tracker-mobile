import { useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import MenuScreen from './src/screens/MenuScreen'
import SenderScreen from './src/screens/SenderScreen'
import TrackerScreen from './src/screens/TrackerScreen'

type Screen = 'menu' | 'sender' | 'tracker'

function generateId() {
  return Math.random().toString(36).substring(2, 8)
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('menu')
  const [trackingId] = useState(generateId)

  return (
    <>
      <StatusBar style="light" />
      {screen === 'menu' && (
        <MenuScreen
          trackingId={trackingId}
          onSender={() => setScreen('sender')}
          onTracker={() => setScreen('tracker')}
        />
      )}
      {screen === 'sender' && (
        <SenderScreen
          trackingId={trackingId}
          onBack={() => setScreen('menu')}
        />
      )}
      {screen === 'tracker' && (
        <TrackerScreen onBack={() => setScreen('menu')} />
      )}
    </>
  )
}
