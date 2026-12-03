import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect } from 'react'
import { Circle, MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { Link } from 'react-router-dom'
import type { Pro } from '../data/types'
import { fmtKm } from '../lib/format'
import { useStore } from '../lib/store'

const pin = (p: Pro) =>
  L.divIcon({
    className: '',
    html: `<div class="pin-avatar" style="width:44px;height:44px"><img src="${p.avatar}" alt=""/></div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    popupAnchor: [0, -22],
  })

const me = L.divIcon({
  className: '',
  html: '<div style="width:18px;height:18px;border-radius:9999px;background:#0b6fb8;border:3px solid #fff;box-shadow:0 0 0 6px rgba(11,111,184,.25)"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
})

function Fit({ pros, origin }: { pros: Pro[]; origin: { lat: number; lng: number } }) {
  const map = useMap()
  useEffect(() => {
    const pts = [origin, ...pros.slice(0, 12)].map((p) => [p.lat, p.lng] as [number, number])
    map.fitBounds(L.latLngBounds(pts).pad(0.15), { maxZoom: 12 })
  }, [map, pros, origin])
  return null
}

export default function MapView({ pros, className = '' }: { pros: Pro[]; className?: string }) {
  const { origin, distanceTo } = useStore()
  return (
    <div className={`overflow-hidden rounded-3xl border border-line ${className}`}>
      <MapContainer center={[origin.lat, origin.lng]} zoom={11} scrollWheelZoom={false} className="size-full">
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Circle center={[origin.lat, origin.lng]} radius={15000} pathOptions={{ color: '#0b6fb8', weight: 1, fillOpacity: 0.06 }} />
        <Marker position={[origin.lat, origin.lng]} icon={me}>
          <Popup>You are here</Popup>
        </Marker>
        {pros.map((p) => (
          <Marker key={p.id} position={[p.lat, p.lng]} icon={pin(p)}>
            <Popup>
              <div className="w-48">
                <div className="font-bold">{p.name}</div>
                <div className="text-xs text-slate-500">{p.headline}</div>
                <div className="mt-1 text-xs">
                  ★ {p.rating.toFixed(1)} ({p.reviewCount}) · {fmtKm(distanceTo(p))}
                </div>
                <Link to={`/pro/${p.id}`} className="mt-2 inline-block font-semibold !text-brand-600">
                  View profile →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
        <Fit pros={pros} origin={origin} />
      </MapContainer>
    </div>
  )
}
