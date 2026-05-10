import Logo from './components/Logo'
import Navbar from './components/Navbar'
import Main from './components/Main'
import Footer from './components/Footer'
import Acab from './components/Acab'
import MainContent from './components/MainContent.jsx'

const App = () => {
  return (
    <main>
      <Logo />
      <Navbar />
      <Main />
      <MainContent />
      <Acab />
      <Footer />
    </main>
  )
}

export default App