import Navbar from './components/NavBarComponents/Navbar'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import Categories from './pages/Categories'
import Offers from './pages/Offers'
import AboutUs from './pages/AboutUs'
import Contact from './pages/Contact'
import Footer from './components/FooterComponents/Footer'

const App = () => {
  return (
    <>
    <Navbar/>

    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/categories" element={<Categories/>} />
      <Route path="/offers" element={<Offers/>} />
      <Route path="/aboutUs" element={<AboutUs/>} />
      <Route path="/contact" element={<Contact/>} />
    </Routes>
    
    <Footer/> 
    </>
    
    
    
  )
}

export default App