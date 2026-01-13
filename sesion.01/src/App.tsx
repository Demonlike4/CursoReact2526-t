import React from 'react'
import Header from './components/Header';
import Saludo from './components/Saludo';
import Tarjeta from './components/Tarjeta';

const App = () => {
  return (
    <div className='min-h-screen bg-gray-100'>
    <Header/>
    <main className='container mx-auto p-4 '>
      <Saludo nombre="Pepe" edad={34} />
      <Saludo/>
      <Saludo nombre="Carla" edad={24} />
      <div className='mt-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        <Tarjeta title="REACT" description='Lenguaje React' urlImage='https://blog.logrocket.com/wp-content/uploads/2023/10/complete-guide-react-refs.png' />
        <Tarjeta title="REACT" description='Lenguaje React' urlImage='https://blog.logrocket.com/wp-content/uploads/2023/10/complete-guide-react-refs.png' />
        <Tarjeta title="REACT" description='Lenguaje React' urlImage='https://blog.logrocket.com/wp-content/uploads/2023/10/complete-guide-react-refs.png' />
        <Tarjeta title="REACT" description='Lenguaje React' urlImage='https://blog.logrocket.com/wp-content/uploads/2023/10/complete-guide-react-refs.png' favorite={true}/>
        
      
      </div>
    </main>
    
    </div>
  )
}

export default App;
