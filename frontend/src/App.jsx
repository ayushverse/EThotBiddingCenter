import { useState, useEffect } from 'react'


function App() {
  const [message, setMessage] = useState('Loading...')
  const [health, setHealth] = useState(null)

  useEffect(() => {
    fetch('http://localhost:5000/')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => setMessage('Backend not connected'))

    fetch('http://localhost:5000/api/health')
      .then(res => res.json())
      .then(data => setHealth(data.status))
      .catch(err => setHealth('Error'))
  }, [])

  return (
    <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-neutral-800 rounded-2xl shadow-2xl p-8 border border-neutral-700">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          EthotBC
        </h1>

        <div className="space-y-6">
          <section className="bg-neutral-900/50 p-4 rounded-xl border border-neutral-700/50">
            <h2 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-2">Backend Status</h2>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${message === 'Backend not connected' ? 'bg-red-500' : 'bg-green-500'} animate-pulse`}></div>
              <p className="text-lg">{message}</p>
            </div>
            {health && (
              <p className="text-xs mt-2 text-neutral-500">API Health: <span className="text-cyan-400">{health}</span></p>
            )}
          </section>

          <section className="bg-neutral-900/50 p-4 rounded-xl border border-neutral-700/50">
            <h2 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-2">Frontend Info</h2>
            <p className="text-neutral-300">React + Vite + Tailwind CSS v4</p>
            <p className="text-xs mt-1 text-neutral-500 italic">Vibrant & Modern UI ready</p>
          </section>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="mt-8 w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 transition-colors rounded-xl font-semibold shadow-lg shadow-blue-900/20"
        >
          Refresh Connection
        </button>
      </div>
    </div>
  )
}

export default App
