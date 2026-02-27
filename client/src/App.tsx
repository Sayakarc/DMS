import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Dashboard from './pages/DashBoard'
import { AuthPage } from './pages/AuthPage'
import type { RootState } from './app/store'
import { useEffect } from 'react'
import { fetchContentsRequest, setCurrentFolder } from './features/drive/driveSlice'

function App() {
  
  const { token } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(setCurrentFolder({id: null}));
    dispatch(fetchContentsRequest());
  },[])

  return (
    <BrowserRouter>
      <Routes>
        
        <Route 
          path="/" 
          element={token ? <Dashboard /> : <Navigate to="/AuthPage" />} 
        />
        
        

        <Route 
          path="/AuthPage" 
          element={!token ? <AuthPage /> : <Navigate to="/" />} 
        />



        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App