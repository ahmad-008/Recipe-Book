import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home.jsx'
import NewRecipe from './pages/NewRecipe.jsx'
import RecipeDetail from './pages/RecipeDetail.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/new' element={<NewRecipe/>}/>
      <Route path='/recipes/:id' element={<RecipeDetail/>}/>
    </Routes>
    </>
    
  )
}

export default App