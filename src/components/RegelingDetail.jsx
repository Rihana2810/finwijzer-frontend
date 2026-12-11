import { useState, useEffect } from 'react'

export default function RegelingDetail({ regelingId, onTerug }) {
  const [regeling, setRegeling] = useState(null)
  const [laden, setLaden] = useState(true)
  const [fout, setFout] = useState(null)

  useEffect(() => {
    setLaden(true)
    setFout(null)
    fetch(`http://localhost:8080/api/regelingen/${regelingId}`)
      .then((res) => {
        if (res.status === 404) throw new Error('niet-gevonden')
        if (!res.ok) throw new Error('serverfout')
        return res.json()
      })
      .then(setRegeling)
      .catch((e) =>
        setFout(
          e.message === 'niet-gevonden'
            ? 'Deze regeling is niet gevonden.'
            : 'De details konden niet worden opgehaald.'
        )
      )
      .finally(() => setLaden(false))
  }, [regelingId])

  return (
    <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'left' }}>
      <button onClick={onTerug}>← Terug naar het overzicht</button>

      {laden && <p>Details laden...</p>}
      {fout && <p>{fout}</p>}

      {regeling && (
        <>
          <h2>{regeling.naam}</h2>
          <small>{regeling.onderwerp}</small>

          <p>{regeling.uitleg}</p>

          <h3>Stappen om in aanmerking te komen</h3>
          <ol>
            {regeling.stappen.map((stap) => (
              <li key={stap.volgorde}>{stap.omschrijving}</li>
            ))}
          </ol>

          {regeling.volledigeUitlegUrl && (
            <p>
              Er zijn meer stappen dan hier staan.{' '}
              <a href={regeling.volledigeUitlegUrl} target="_blank" rel="noopener noreferrer">
                Bekijk de volledige uitleg
              </a>
            </p>
          )}

          <p>
            Aanvragen of meer weten? Ga naar{' '}
            <a href={regeling.instantieUrl} target="_blank" rel="noopener noreferrer">
              {regeling.instantieNaam}
            </a>
            .
          </p>

          <p>
            <small>
              Dit is een eerste indruk, geen besluit. Controleer de voorwaarden altijd bij de
              instantie.
            </small>
          </p>
        </>
      )}
    </div>
  )
}