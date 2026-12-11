import { useState, useEffect } from 'react'

export default function Regelingenoverzicht({ optieIds, onKies, onOpnieuw }) {
  const [regelingen, setRegelingen] = useState([])
  const [laden, setLaden] = useState(true)
  const [fout, setFout] = useState(null)
  const [filter, setFilter] = useState('Alle')

  useEffect(() => {
    fetch('http://localhost:8080/api/antwoorden', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ optieIds }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Serverfout')
        return res.json()
      })
      .then(setRegelingen)
      .catch(() => setFout('Het overzicht kon niet worden opgehaald.'))
      .finally(() => setLaden(false))
  }, [optieIds])

  if (laden) return <p>Overzicht laden...</p>
  if (fout) return <p>{fout}</p>

  const onderwerpen = ['Alle', ...new Set(regelingen.map((r) => r.onderwerp))]
  const zichtbaar =
    filter === 'Alle' ? regelingen : regelingen.filter((r) => r.onderwerp === filter)

  return (
    <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'left' }}>
      <h2>Jouw mogelijke regelingen</h2>
      <p>
        Dit is een eerste indruk, geen besluit. Controleer de voorwaarden altijd
        bij de instantie.
      </p>

      {regelingen.length === 0 ? (
        <p>Er zijn geen regelingen gevonden bij jouw antwoorden.</p>
      ) : (
        <>
          <div style={{ marginBottom: '1rem' }}>
            {onderwerpen.map((onderwerp) => (
              <button
                key={onderwerp}
                onClick={() => setFilter(onderwerp)}
                aria-pressed={filter === onderwerp}
                style={{
                  marginRight: '0.5rem',
                  fontWeight: filter === onderwerp ? 'bold' : 'normal',
                }}
              >
                {onderwerp}
              </button>
            ))}
          </div>

          <ul style={{ listStyle: 'none', padding: 0 }}>
            {zichtbaar.map((regeling) => (
              <li
                key={regeling.id}
                style={{ border: '1px solid #999', padding: '12px', marginBottom: '8px' }}
              >
                <strong>{regeling.naam}</strong>
                <br />
                <small>{regeling.onderwerp}</small>
                <br />
                <button onClick={() => onKies(regeling.id)} style={{ marginTop: '8px' }}>
                  Bekijk details
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <button onClick={onOpnieuw}>Opnieuw beginnen</button>
    </div>
  )
}