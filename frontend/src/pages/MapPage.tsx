import { useEffect, useState } from 'react'
import MapView from '@/features/map/MapView'
import SubmissionForm from '@/features/map/SubmissionForm'
import { getLocations } from '@/shared/storage/storage'
import type { RecyclingLocation } from '@/types'

export default function MapPage() {
  const [locations, setLocations] = useState<RecyclingLocation[]>([])
  const [selectedLocation, setSelectedLocation] = useState<RecyclingLocation | null>(null)

  useEffect(() => {
    getLocations().then(setLocations)
  }, [])

  return (
    <div className="relative h-[calc(100vh-57px)]">
      <MapView locations={locations} onSelect={setSelectedLocation} />
      {selectedLocation && (
        <SubmissionForm
          location={selectedLocation}
          onClose={() => setSelectedLocation(null)}
          onSaved={() => {}}
        />
      )}
    </div>
  )
}