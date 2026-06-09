import * as Location from 'expo-location'
import * as TaskManager from 'expo-task-manager'
import { BACKGROUND_TASK } from '../constants'
import { getSocket } from './socket'

let isTracking = false
let currentTrackingId = ''

TaskManager.defineTask(BACKGROUND_TASK, async ({ data, error }: any) => {
  if (error) return
  if (!data) return

  const { locations } = data as { locations: Location.LocationObject[] }
  const loc = locations[locations.length - 1]
  if (!loc) return

  const { latitude, longitude } = loc.coords
  const socket = getSocket()
  socket.emit('update-location', {
    trackingId: currentTrackingId,
    lat: latitude,
    lng: longitude,
    label: 'Yo',
  })
})

export async function requestPermissions() {
  const foreground = await Location.requestForegroundPermissionsAsync()
  if (!foreground.granted) return false

  const background = await Location.requestBackgroundPermissionsAsync()
  return background.granted
}

export async function startBackgroundTracking(trackingId: string) {
  if (isTracking) return

  currentTrackingId = trackingId
  const socket = getSocket()
  socket.emit('join-track', trackingId)

  await Location.startLocationUpdatesAsync(BACKGROUND_TASK, {
    accuracy: Location.Accuracy.High,
    timeInterval: 5000,
    distanceInterval: 5,
    foregroundService: {
      notificationTitle: 'GPS Tracker',
      notificationBody: 'Compartiendo ubicación en tiempo real...',
    },
    pausesUpdatesAutomatically: false,
  })

  isTracking = true
}

export async function stopBackgroundTracking() {
  if (!isTracking) return

  await Location.stopLocationUpdatesAsync(BACKGROUND_TASK)
  isTracking = false
  currentTrackingId = ''
}

export function watchForegroundLocation(
  callback: (lat: number, lng: number) => void,
): Promise<Location.LocationSubscription> {
  return Location.watchPositionAsync(
    { accuracy: Location.Accuracy.High, timeInterval: 3000, distanceInterval: 1 },
    (loc) => callback(loc.coords.latitude, loc.coords.longitude),
  )
}

export function isTrackingActive() {
  return isTracking
}
