import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Header from './components/Header'
import Home from './components/Home'
const App = () => 
  <BrowserRouter>
  <Header/>
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<h1>About</h1>}/>
    <Route path='/contact' element={<h1>Contact</h1>}/>
    <Route path='*' element={<h1>Not Found</h1>}/>
  </Routes>
  </BrowserRouter>
export default App