import React, { use } from 'react'
import PlatoCard from './PlatoCard'
import type { Plato } from '../types'

interface PlatosListProps {
    platosPromises: Promise<Plato[]>
}

const PlatosList = ({platosPromises}:PlatosListProps) => {
    //magia de react 19.2, el hook use
    //el use no impide renderizar lo de abajo hasta que la promesa sea resuelta. Cuando la promesa sea resuelta la renderiaz en platos.
    const platos = use(platosPromises)
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
        {platos.map((plato: Plato)=>(
            <PlatoCard  key={plato.id} plato={plato}/>
        ))}
    </div>
  )
}

export default PlatosList
