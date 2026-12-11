import { useState } from 'react'
import Vragenlijst from './components/Vragenlijst'
import Regelingenoverzicht from './components/Regelingenoverzicht'
import RegelingDetail from './components/RegelingDetail'

export default function App() {
  const [optieIds, setOptieIds] = useState(null)
  const [gekozenRegelingId, setGekozenRegelingId] = useState(null)

  if (optieIds === null) {
    return <Vragenlijst onKlaar={setOptieIds} />
  }

  return (
    <>
      {/* Het overzicht blijft bestaan (alleen verborgen), zodat het gekozen filter bewaard blijft. */}
      <div style={{ display: gekozenRegelingId === null ? 'block' : 'none' }}>
        <Regelingenoverzicht
          optieIds={optieIds}
          onKies={setGekozenRegelingId}
          onOpnieuw={() => {
            setGekozenRegelingId(null)
            setOptieIds(null)
          }}
        />
      </div>

      {gekozenRegelingId !== null && (
        <RegelingDetail
          regelingId={gekozenRegelingId}
          onTerug={() => setGekozenRegelingId(null)}
        />
      )}
    </>
  )
}