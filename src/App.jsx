import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import Create from './pages/Create'
import Products from './pages/Products'
import Home from './pages/Home'
import page from './pages/page'
import Pagess from './pages/Pagess'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Products/>}/>
          <Route path='create' element={<Create/>}/>
          <Route path='home' element={<Home/>}/>
          <Route path='page' element={<Pagess/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App