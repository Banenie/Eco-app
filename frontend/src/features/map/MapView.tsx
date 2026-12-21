import Map, { Marker, Popup } from 'react-map-gl/maplibre'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useState } from 'react'
import type { RecyclingLocation } from '@/types'
import { setWorkerUrl } from 'maplibre-gl'

setWorkerUrl('/maplibre-gl-worker.mjs')

interface MapViewProps {
  locations: Array<{ id: string; name: string; address: string; lat: number; lng: number }>
  onSelect: (loc: RecyclingLocation) => void
}

export default function MapView({ locations, onSelect }: MapViewProps) {
  const [selected, setSelected] = useState<RecyclingLocation | null>(null)

  return (
    <Map
      initialViewState={{
        longitude: 37.6173,
        latitude: 55.7558,
        zoom: 11,
      }}
      style={{ width: '100%', height: '100%' }}
      mapStyle={{
        version: 8,
        sources: {
          osm: {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '© OpenStreetMap contributors',
            maxzoom: 19,
          },
        },
        layers: [
          {
            id: 'osm',
            type: 'raster',
            source: 'osm',
            paint: {
              'raster-opacity': 0.65,
            },
          },
        ],
      }}
    >
      {locations.map((loc) => (
        <Marker
          key={loc.id}
          longitude={loc.lng}
          latitude={loc.lat}
          anchor="bottom"
          onClick={(e) => {
            e.originalEvent.stopPropagation()
            setSelected(loc)
          }}
        >
          <div className="cursor-pointer text-2xl">📍</div>
        </Marker>
      ))}

      {selected && (
        <Popup
          longitude={selected.lng}
          latitude={selected.lat}
          anchor="top"
          onClose={() => setSelected(null)}
          closeOnClick={false}
        >
          <div className="min-w-48 p-1">
            <div className="font-semibold">{selected.name}</div>
            <div className="text-xs text-gray-500">{selected.address}</div>
            <button
              className="mt-2 w-full rounded bg-green-600 px-3 py-1 text-sm text-white hover:bg-green-700"
              onClick={() => {
                onSelect(selected)
                setSelected(null)
              }}
            >
              Сдать
            </button>
          </div>
        </Popup>
      )}
    </Map>
  )
}