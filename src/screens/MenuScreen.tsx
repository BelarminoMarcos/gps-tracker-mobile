import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

interface Props {
  onSender: () => void
  onTracker: () => void
  trackingId: string
}

export default function MenuScreen({ onSender, onTracker, trackingId }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>GPS Tracker</Text>
      <Text style={styles.sub}>Seguimiento en tiempo real</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📍 Enviar ubicación</Text>
        <Text style={styles.cardText}>Comparte tu GPS incluso en segundo plano</Text>
        <Text style={styles.code}>
          Código: <Text style={styles.codeValue}>{trackingId}</Text>
        </Text>
        <TouchableOpacity style={styles.btn} onPress={onSender}>
          <Text style={styles.btnText}>Iniciar envío</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.divider}>o</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🗺️ Ver en mapa</Text>
        <Text style={styles.cardText}>Sigue una ubicación en vivo</Text>
        <TouchableOpacity style={styles.btn} onPress={onTracker}>
          <Text style={styles.btnText}>Abrir mapa</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a', padding: 20, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center', color: '#22d3ee', marginBottom: 4 },
  sub: { fontSize: 14, textAlign: 'center', color: '#71717a', marginBottom: 32 },
  card: { backgroundColor: '#1a1a2e', borderRadius: 12, padding: 20, borderWidth: 1, borderColor: '#27272a' },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#e4e4e7', marginBottom: 6 },
  cardText: { fontSize: 14, color: '#a1a1aa', marginBottom: 8 },
  code: { fontSize: 14, color: '#a1a1aa', marginBottom: 16 },
  codeValue: { color: '#22d3ee', fontWeight: '700' },
  btn: { backgroundColor: '#22d3ee', borderRadius: 8, padding: 14, alignItems: 'center' },
  btnText: { color: '#0f0f1a', fontWeight: '700', fontSize: 16 },
  divider: { textAlign: 'center', color: '#52525b', marginVertical: 16, textTransform: 'uppercase', letterSpacing: 2 },
})
