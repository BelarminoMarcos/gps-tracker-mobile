import { useState, useEffect, useRef } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import MapView, { Marker, Region } from 'react-native-maps'
import { getSocket } from '../services/socket'

interface Props {
  onBack: () => void
}

export default function TrackerScreen({ onBack }: Props) {
  const [code, setCode] = useState('')
  const [joined, setJoined] = useState(false)
  const [loc, setLoc] = useState<{ lat: number; lng: number } | null>(null)
  const mapRef = useRef<MapView>(null)

  function join() {
    if (!code.trim()) return
    setJoined(true)
    const socket = getSocket()
    socket.emit('join-track', code.trim())

    socket.on('location-update', (data: { lat: number; lng: number }) => {
      const pos = { lat: data.lat, lng: data.lng }
      setLoc(pos)
      mapRef.current?.animateToRegion({
        latitude: pos.lat,
        longitude: pos.lng,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }, 1000)
    })
  }

  if (!joined) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🗺️ Ver en mapa</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Código de seguimiento</Text>
          <TextInput
            style={styles.input}
            value={code}
            onChangeText={setCode}
            placeholder="Ej: abc123"
            placeholderTextColor="#52525b"
            autoCapitalize="none"
          />
          <TouchableOpacity style={styles.btn} onPress={join}>
            <Text style={styles.btnText}>Seguir</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.btnOutline]} onPress={onBack}>
            <Text style={styles.btnTextOutline}>Volver</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  const region: Region = loc
    ? { latitude: loc.lat, longitude: loc.lng, latitudeDelta: 0.01, longitudeDelta: 0.01 }
    : { latitude: 19.5, longitude: -98.0, latitudeDelta: 10, longitudeDelta: 10 }

  return (
    <View style={styles.container}>
      <View style={styles.bar}>
        <Text style={styles.barText}>Siguiendo: <Text style={styles.codeText}>{code}</Text></Text>
        {loc && (
          <Text style={styles.barCoords}>
            {loc.lat.toFixed(6)}, {loc.lng.toFixed(6)}
          </Text>
        )}
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backLink}>Salir</Text>
        </TouchableOpacity>
      </View>
      <MapView ref={mapRef} style={styles.map} initialRegion={region} showsUserLocation={false}>
        {loc && (
          <Marker coordinate={{ latitude: loc.lat, longitude: loc.lng }} title="Ubicación">
            <Text style={{ fontSize: 28 }}>📍</Text>
          </Marker>
        )}
      </MapView>
      {!loc && (
        <View style={styles.waiting}>
          <Text style={styles.waitingText}>Esperando ubicación...</Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center', color: '#e4e4e7', marginBottom: 20 },
  card: { backgroundColor: '#1a1a2e', borderRadius: 12, padding: 20, margin: 20, borderWidth: 1, borderColor: '#27272a' },
  label: { fontSize: 14, color: '#a1a1aa', marginBottom: 8 },
  input: {
    backgroundColor: '#27272a', borderRadius: 8, padding: 12, color: '#e4e4e7',
    fontSize: 16, borderWidth: 1, borderColor: '#3f3f46', marginBottom: 12,
  },
  btn: { backgroundColor: '#22d3ee', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#0f0f1a', fontWeight: '700', fontSize: 16 },
  btnOutline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#3f3f46' },
  btnTextOutline: { color: '#e4e4e7', fontWeight: '600', fontSize: 14 },
  bar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 12, backgroundColor: '#1a1a2e', borderBottomWidth: 1, borderColor: '#27272a',
  },
  barText: { color: '#a1a1aa', fontSize: 14 },
  codeText: { color: '#22d3ee', fontWeight: '700' },
  barCoords: { color: '#22d3ee', fontSize: 12, fontFamily: 'monospace' },
  backLink: { color: '#818cf8', fontSize: 14, fontWeight: '600' },
  map: { flex: 1 },
  waiting: { position: 'absolute', bottom: 40, left: 20, right: 20, alignItems: 'center' },
  waitingText: { color: '#52525b', fontSize: 16 },
})
