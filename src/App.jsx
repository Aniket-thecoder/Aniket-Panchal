import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Footer from './components/Footer'
import ContactForm from './components/ContactForm'

function App() {
  return (
    <>
    <Navbar />
    <Home />
    <About />
   {/* <Projects /> */}
    <Skills />
    <ContactForm />
    <Footer />
    </>
  )
}

export default App