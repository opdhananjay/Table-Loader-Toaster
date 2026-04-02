import { lazy, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Loader from './Loader';
import { Route, Routes, useNavigate } from 'react-router-dom';
import TablePage from './TablePage';
import Home from './Home';

function App() {

  const [loading,setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLoading = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }

  const handleNavigate = () => {
    setLoading(true);
    navigate('/table');
    setLoading(false);
  }

  return (
    <>
      {loading && <Loader />} 
      <Routes>
        <Route path="/" element={<Home handleNavigate={handleNavigate} handleLoading={handleLoading} />} />
        <Route path="/table" element={<TablePage />} />
      </Routes>
    </>
  )
}

export default App
