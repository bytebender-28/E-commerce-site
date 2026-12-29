import HeroText from './HeroText'
import ImageScroll from './ImageScroll'

const  Hero= () => {
  return (
    <section className="text-amber-50 bg-gray-600 min-h-124  flex justify-between py-16 px-15 ">
         
        <HeroText/>
        <ImageScroll/>
        

    </section>
  )
}

export default Hero