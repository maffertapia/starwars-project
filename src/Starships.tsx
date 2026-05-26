import { useState, useEffect } from 'react'
import StarshipCard from './StarshipCard'

interface Starship {
  name: string
  model: string
  crew: string
  length: string
  starship_class: string
}

export default function Starships() {
  const [starships, setStarships] = useState<Starship[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('https://swapi.dev/api/starships/')
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar los datos')
        return res.json()
      })
      .then(data => {
        setStarships(data.results)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  // Early return para loading
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-40">
        <p className="text-slate-400 animate-pulse">Cargando naves...</p>
      </div>
    )
  }

  // Early return para error
  if (error) {
    return (
      <div className="bg-red-900/50 border border-red-700 text-red-200 px-6 py-4 rounded-xl">
        {error}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {starships.map((ship, index) => (
        <StarshipCard
          key={index}
          name={ship.name}
          model={ship.model}
          crew={ship.crew}
          length={ship.length}
          starshipClass={ship.starship_class}
        />
      ))}
    </div>
  )
}