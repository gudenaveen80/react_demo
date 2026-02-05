import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Ravi from './App'
import {Naveen} from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ravi/>
    <Naveen/>
  </StrictMode>,
)
