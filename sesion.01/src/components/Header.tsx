import React from 'react'
//Crear unn componente llamado header que muestre un header con vuestro nombre
const Header = () => {
  return (
    <header className='bg-blue-700 text-white p-4 shadow-md'>
      <div className='container mx-auto'>
        <h2 className='text-3xl'>Andrés Martínez Martínez</h2>
      </div>
    </header>
  )
}

export default Header
