import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Stats from './components/Stats'
import Portfolio from './components/Portfolio'
import TechStack from './components/TechStack'
import Process from './components/Process'
import About from './components/About'
import Footer from './components/Footer'
import NetworkBackground from './components/NetworkBackground'

function App() {
  return (
    <>
      <NetworkBackground />
      <div className="app-content">
        <Header />
        <main>
          <Hero />
          <About />
          <Services />
          <Stats />
          <Portfolio />
          <TechStack />
          <Process />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
