import { useId } from 'react'
import searchIcon from '../../assets/search.png'

const SearchBar = () => {

    const searchId = useId();    //dynamic id for reusable component

    return (
        
        <label htmlFor={searchId}> 
            <div className='flex flex-row bg-amber-50 rounded-4xl h-10 w-60 items-center py-2 px-4 space-x-3'>
                <span><img className='w-5 h-5 ' src={searchIcon} /></span>
                <input className='bg-amber-50 border-0 outline-none' id={searchId} type="text" placeholder='Search'/>    
                    
            </div>
        </label>
    )
}

export default SearchBar