import { useState } from 'react'
import Vragenlijst from './components/Vragenlijst'

export default function App() {
  const [optieIds, setOptieIds] = useState(null)

  return optieIds === null
    ? <Vragenlijst onKlaar={setOptieIds} />
    : <p>Gekozen antwoordopties: {optieIds.join(', ')}</p>
}