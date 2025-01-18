
import './App.css'

import { Route, Routes } from 'react-router-dom'

import Aboutus from './pages/Aboutus'
import Home from './pages/Home'
import Notfound from './pages/Notfound'
import Signup from './pages/Signup'

function App() {

  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<Aboutus />} />
      <Route path='*' element={<Notfound />} />
      <Route path='/signup' element={<Signup />} />
    </Routes>
  )
}

export default App
