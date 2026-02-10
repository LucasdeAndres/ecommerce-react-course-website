
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Auth from './pages/Auth'
import Chekout from './pages/Chekout'
import Home from './pages/Home'

function App() {

  return (
    <div className='app'>
      <Navbar/>
      <Routes>
        <Route path='/' element={ <Home/> }/>
        <Route path='/auth' element={<Auth/>}/>
        <Route path='/checkout' element={<Chekout/>}/>
      </Routes>
    </div>
  )
}

export default App
