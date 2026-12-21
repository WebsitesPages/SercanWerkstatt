import Icons from '@/components/inal/Icons'
import Header from '@/components/inal/Header'
import CarStory from '@/components/inal/CarStory'
import Comparison from '@/components/inal/Comparison'
import Services from '@/components/inal/Services'
import Workshop from '@/components/inal/Workshop'
import Gallery from '@/components/inal/Gallery'
import Contact from '@/components/inal/Contact'
import Footer from '@/components/inal/Footer'
import Dialogs from '@/components/inal/Dialogs'
import Interactions from '@/components/inal/Interactions'

export default function Home() {
  return (
    <>
      <Icons />
      <Header />
      <main>
        <CarStory />
        <Comparison />
        <Services />
        <Workshop />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Dialogs />
      <Interactions />
    </>
  )
}
