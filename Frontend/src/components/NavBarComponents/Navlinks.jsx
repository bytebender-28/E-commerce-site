import {NavLink} from 'react-router-dom'

const Navlinks = () => {
  return (
    <nav >
        <ul className='text-white flex space-x-8' >
            <li>  
            <NavLink to="/" className={({isActive}) => isActive? ' font-bold text-[#FF6F50]' : ''}>Home</NavLink>  
            </li>
             <li>  
            <NavLink to="/categories" className={({isActive}) => isActive? ' font-bold text-[#FF6F50]' : ''}>Categories</NavLink>  
            </li>
             <li>  
            <NavLink to="/offers" className={({isActive}) => isActive? ' font-bold text-[#FF6F50]' : ''}>Offers</NavLink>  
            </li>
           <li>  
            <NavLink to="/aboutUs" className={({isActive}) => isActive? ' font-bold text-[#FF6F50]' : ''}>About Us</NavLink>  
            </li>
             <li>  
            <NavLink to="/contact" className={({isActive}) => isActive? ' font-bold text-[#FF6F50]' : ''}>Contact</NavLink>
            </li>  
        </ul>
    </nav>
  )
}

export default Navlinks