import { useState, useEffect, useRef } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import {
  requestPermissions,
  startBackgroundTracking,
  stopBackgroundTracking,
  watchForegroundLocation,
} from '../services/location'

interface Props {
  trackingId: string
  onBack: () => void
}

export default function SenderScreen({ trackingId, onBack }: Props) {
  const [active, setActive] = useState(false)
  const [coords, setCoords] = useState('')
  const watcher = useRef<{ remove: () => void } | null>(null)

  async function toggle() {
    if (active) {
      if (watcher.current) { watcher.current.remove(); watcher.current = null }
      await stopBackgroundTracking()
      setActive(false)
      setCoords('')
    } else {
      const granted = await requestPermissions()
      if (!granted) { setCoords('Permiso denegado'); return }

      setCoords('Esperando GPS...')
      await startBackgroundTracking(trackingId)

      watcher.current = await watchForegroundLocation((lat, lng) => {
        setCoords(`${lat.toFixed(6)}, ${lng.toFixed(6)}`)
      })

      setActive(true)
    }
  }

  useEffect(() => {
    return () => { if (watcher.current) watcher.current.remove() }
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📍 Enviando ubicación</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Código</Text>
        <Text style={styles.code}>{trackingId}</Text>

        <Text style={styles.label}>Estado</Text>
        <Text style={[styles.status, active && styles.active]}>
          {active ? 'ACTIVO' : 'DETENIDO'}
        </Text>

        <Text style={styles.label}>Ubicación</Text>
        <Text style={styles.coords}>{coords || '---'}</Text>

        <Text style={styles.hint}>
          {active
            ? 'La app sigue enviando tu ubicación incluso en segundo plano.'
            : 'Presiona iniciar para compartir tu ubicación.'}
        </Text>

        <TouchableOpacity style={[styles.btn, active && styles.btnDanger]} onPress={toggle}>
          <Text style={[styles.btnText, active && styles.btnTextDanger]}>
            {active ? 'Detener' : 'Iniciar'}
          </Text>
        </TouchableOpacity>

        {active && (
          <TouchableOpacity style={[styles.btn, styles.btnOutline]} onPress={onBack}>
            <Text style={styles.btnTextOutline}>Ir al menú (sin detener)</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a', padding: 20, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center', color: '#e4e4e7', marginBottom: 20 },
  card: { backgroundColor: '#1a1a2e', borderRadius: 12, padding: 20, borderWidth: 1, borderColor: '#27272a' },
  label: { fontSize: 12, color: '#71717a', textTransform: 'uppercase', letterSpacing: 1, marginTop: 12, marginBottom: 2 },
  code: { fontSize: 24, fontWeight: '700', color: '#22d3ee', fontFamily: 'monospace' },
  status: { fontSize: 16, color: '#ef4444', fontWeight: '600' },
  active: { color: '#22d3ee' },
  coords: { fontSize: 16, color: '#e4e4e7', fontFamily: 'monospace' },
  hint: { fontSize: 13, color: '#52525b', marginVertical: 16, lineHeight: 18 },
  btn: { backgroundColor: '#22d3ee', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 8 },
  btnDanger: { backgroundColor: '#ef4444' },
  btnText: { color: '#0f0f1a', fontWeight: '700', fontSize: 16 },
  btnTextDanger: { color: '#fff' },
  btnOutline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#3f3f46' },
  btnTextOutline: { color: '#e4e4e7', fontWeight: '600', fontSize: 14 },
})
