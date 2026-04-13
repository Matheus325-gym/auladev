import { useState } from "react"
import Menu from "./components/Menu"
import Categorias from "./components/Categorias"
import Dados from "./data/dados.js"

//OBTEM TODAS A CATEGORIAS DO MENU 
// O BOTÃO TODOS NO INICIO

const todasCategorias =["todos",...new Set(Dados.map((item)=>item.Categoria))]

function App() {
  //HOOK - useState - manipula o estado da variavel
  const [menuItens,setMenuItens]=useState(Dados);
  const [Categorias]=useState(todasCategorias)


  return (
    <div className="min-h-screen bg-gray-100 text-gray-700 font-sans flex flex-col">
      <header className="py-12 ">
        <div>
          <h1>Cardápio Fiap</h1>
          <div></div>
        </div>
      </header>
    </div>
  )
}

export default App
