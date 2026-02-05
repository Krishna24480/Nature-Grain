import { Routes,Route } from 'react-router-dom'
import './App.css'
import MembershipForm from './Component/MembershipForm'
import YearlyPass from './Component/YearlyPass'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<MembershipForm />} />
        <Route path="/pass" element={<YearlyPass />} />
      </Routes>
    </>
  )
}

export default App
