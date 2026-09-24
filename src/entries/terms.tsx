import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../fonts'
import '../index.css'
import TermsOfUse from '../pages/TermsOfUse'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TermsOfUse />
  </StrictMode>,
)
