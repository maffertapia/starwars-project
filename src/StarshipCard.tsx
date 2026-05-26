interface StarshipCardProps {
  name: string
  model: string
  crew: string
  length: string
  starshipClass: string
}

export default function StarshipCard({ name, model, crew, length, starshipClass }: StarshipCardProps) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-yellow-400 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/10">
      <h2 className="text-yellow-400 text-xl font-bold mb-4">{name}</h2>
      <div className="space-y-2">
        <p className="text-slate-300 text-sm">
          <span className="text-slate-500">Modelo:</span> {model}
        </p>
        <p className="text-slate-300 text-sm">
          <span className="text-slate-500">Clase:</span> {starshipClass}
        </p>
        <p className="text-slate-300 text-sm">
          <span className="text-slate-500">Tripulación:</span> {crew}
        </p>
        <p className="text-slate-300 text-sm">
          <span className="text-slate-500">Longitud:</span> {length} m
        </p>
      </div>
    </div>
  )
}