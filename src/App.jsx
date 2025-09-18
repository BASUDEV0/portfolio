import React from 'react'
import Hero from './assets/Pages/Hero'
import About from './assets/Pages/About'
import Portfolio from './assets/Pages/Portfolio'
import Stack from './assets/Pages/Stack'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <Stack />
      <Footer />
    </>
  )
}

export default App