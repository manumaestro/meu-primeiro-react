import './App.css'
import Footer from './components/Footer.jsx'
import Header from './components/header.jsx'
import Botao from './components/Botao.jsx'
import Prato from './components/prato.jsx'

function App() {

  return (
    <>
    <Header></Header>
    <div>
      <h1>Olá mundo React!</h1>
      <p>Editando o App.jsx</p>
    </div>
    <div>
      <h2>Testando novos elementos</h2>
    </div>
    <Footer></Footer>
    <Botao></Botao>
    <Prato></Prato>
    </>

  )
}

export default App