import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const Buttonsz=() => {
  return (
    <div>
      <h1>hello from react App</h1>
    </div>
  )
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
   

   <Buttonsz />

   
  </StrictMode>,
)
