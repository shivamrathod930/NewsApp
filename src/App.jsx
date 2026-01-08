import './App.css'
import Navbar from "./Component/Navbar"
import News from "./page/News"
import Catogry from "./Component/Catogry"
import Footer from "./Component/Footer"

const App = () => {


  return (
    <>
      <Navbar className={'sticky top-0 z-20'}/>
      <Catogry className={'p-7 sticky top-10 z-10 bg-base-100'} />
      <News className={'p-7'}/>
      <Footer/>
    </>
  )
}

export default App