import { useState } from 'react'
import { Eye, RotateCw, Sparkles, Maximize2 } from 'lucide-react'

export default function VirtualTourViewer({ tourImage, roomName }) {
  const [isRotating, setIsRotating] = useState(false)

  return (
    <div className="relative overflow-hidden rounded-3xl border border-champagne/30 bg-obsidian p-2 shadow-2xl">
      {/* 360 View Frame */}
      <div className="relative h-96 w-full overflow-hidden rounded-2xl">
        <img
          src={tourImage}
          alt={`360 Virtual Tour of ${roomName}`}
          className={`h-full w-full object-cover transition-transform duration-1000 ${
            isRotating ? 'scale-110 rotate-1' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />

        {/* 360 Controls Overlay */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian/80 backdrop-blur-md px-3.5 py-1.5 text-xs text-champagne font-medium border border-champagne/30">
            <Eye size={14} /> 360° Interactive Tour
          </span>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
          <button
            onClick={() => setIsRotating((prev) => !prev)}
            className="flex items-center gap-2 rounded-full bg-champagne px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-obsidian shadow-lg shadow-champagne/20 hover:bg-champagne-light transition-colors"
          >
            <RotateCw size={14} className={isRotating ? 'animate-spin' : ''} />
            <span>{isRotating ? 'Pause Panorama' : 'Rotate 360° View'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
