import React, { Suspense, useState } from 'react'
import Header from './components/Header'
import { fetchPlatos } from './utils/api'
import PlatosList from './components/PlatosList'
import LoadingFallback from './components/LoadingFallback'
//LA DATA HAY QUE METERLA EN EL APP PARA QUE SE PUEDA VER EN TODA MI página

const App = () => {

    const [platosPromises, setPlatosPromises] = useState(() => fetchPlatos())


  return (
    <div className='min-h-screen bg-gray-50 py-12 px-4 sm:px-8'>
      <div className='max-w-7xl mx-auto'>
        <Header/>
      
        <Suspense fallback={<LoadingFallback message="Cocinando platos para ti ..- 🍽️"/>}>
          <PlatosList platosPromises={platosPromises}/>
        </Suspense>
        
      </div>
    </div>
  )
}

export default App
