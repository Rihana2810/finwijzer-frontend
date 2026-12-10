import { useState } from 'react'
import Vragenlijst from './components/Vragenlijst'
import Regelingenoverzicht from './components/Regelingenoverzicht'

export default function App() {
  const [optieIds, setOptieIds] = useState(null)

  return optieIds === null ? (
    <Vragenlijst onKlaar={setOptieIds} />
  ) : (
    <Regelingenoverzicht optieIds={optieIds} onOpnieuw={() => setOptieIds(null)} />
  )
}