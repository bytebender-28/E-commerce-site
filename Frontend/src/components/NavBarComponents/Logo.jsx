import React from 'react'
import reactLogo from '../../assets/react.svg'

const Logo = () => {
  return (
    <button>
        <img className='w-10 h-10 animate-[spin_20s_linear_infinite]' src={reactLogo} alt="Logo" />
    
    </button>
  )
}

export default Logo