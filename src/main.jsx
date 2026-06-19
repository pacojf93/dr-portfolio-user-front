import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './scss/styles.scss'
import * as bootstrap from 'bootstrap'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './components/Home.jsx'
import Contact from './components/Contact.jsx'
import Bio from './components/Bio.jsx'
import Procedures from './components/Procedures.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}>
          <Route index element={<Home />} />
          <Route path='bio' element={<Bio />} />
          <Route path='procedures' element={<Procedures />} />
          <Route path='contact' element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
