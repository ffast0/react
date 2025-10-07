import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import Create from './pages/Create'
import Products from './pages/Products'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Products/>}/>
          <Route path='create' element={<Create/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App