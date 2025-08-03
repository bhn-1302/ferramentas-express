import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import PasswordGenerator from './pages/PasswordGenerator'
import ImcCalculator from './pages/ImcCalculator'
import WordCounter from './pages/WordCounter'

function App() {

  return (
    <>
      <Header />
      <main style={{minHeight: '70vh', padding: '1rem'}}>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/gerador-senhas' element={<PasswordGenerator />}/>
          <Route path='/calculadora-imc' element={<ImcCalculator />}/>
          <Route path='/contador-palavras' element={<WordCounter />}/>
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
