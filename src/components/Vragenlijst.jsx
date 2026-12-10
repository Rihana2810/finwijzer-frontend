import { useState, useEffect } from 'react'

export default function Vragenlijst({ onKlaar }) {
  const [vragen, setVragen] = useState([])
  const [index, setIndex] = useState(0)
  const [antwoorden, setAntwoorden] = useState({})
  const [fout, setFout] = useState(null)

  useEffect(() => {
    fetch('http://localhost:8080/api/vragen')
      .then((res) => {
        if (!res.ok) throw new Error('Serverfout')
        return res.json()
      })
      .then(setVragen)
      .catch(() => setFout('De vragen konden niet worden opgehaald.'))
  }, [])

  if (fout) return <p>{fout}</p>
  if (vragen.length === 0) return <p>Laden...</p>

  const vraag = vragen[index]
  const gekozen = antwoorden[vraag.id]
  const laatste = index === vragen.length - 1

  return (
    <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'left' }}>
      <p>Vraag {index + 1} van {vragen.length}</p>
      <h2>{vraag.tekst}</h2>

      {vraag.opties.map((o) => (
        <label key={o.id} style={{ display: 'block', margin: '0.5rem 0' }}>
          <input
            type="radio"
            name={`vraag-${vraag.id}`}
            checked={gekozen === o.id}
            onChange={() => setAntwoorden({ ...antwoorden, [vraag.id]: o.id })}
          />
          {' '}{o.tekst}
        </label>
      ))}

      <button disabled={index === 0} onClick={() => setIndex(index - 1)}>
        Vorige
      </button>
      {' '}
      <button
        disabled={!gekozen}
        onClick={() =>
          laatste ? onKlaar(Object.values(antwoorden)) : setIndex(index + 1)
        }
      >
        {laatste ? 'Afronden' : 'Volgende'}
      </button>
    </div>
  )
}