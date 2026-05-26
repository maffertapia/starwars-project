import Starships from './Starships'

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-10">
      <h1 className="text-4xl font-bold text-yellow-400 mb-2">Naves de Star Wars</h1>
      <p className="text-slate-400 mb-8">Explorando naves espaciales de la galaxia</p>
      <Starships />
    </div>
  )
}

export default App