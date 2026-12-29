import Logo from './Logo'
import Navlinks from './Navlinks'
import SearchBar from './SearchBar'
import UserMenu from './UserMenu'
import CartButton from './CartButton'

const Navbar = () => {

    
    return (

        <header className='bg-gray-700 flex justify-between items-center min-h-22 py-6 px-15'>
            <Logo/>
            <Navlinks/> 
            <div className='flex items-center space-x-8'>
                <SearchBar/>
                <UserMenu/>
                <CartButton/>


            </div> 
        </header>
    
    )
}

export default Navbar