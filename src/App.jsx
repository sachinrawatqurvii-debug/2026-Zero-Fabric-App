import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import InputComponent from './components/InputComponent'
import NavComponent from './components/NavComponent'
import FabricNumberDetails from './pages/FabricNumberDetails'
import Log from './pages/Log'
import { ColorContextProvider } from './state/ColorContextProvider'
import UploadFabricNumbers from './pages/UploadFabricNumbers'
import FabricNumbers from './pages/FabricNumbers'

const App = () => {
  return (
    <ColorContextProvider>
      <BrowserRouter>
        <NavComponent />
        <Routes>
          <Route path='/' element={<InputComponent />} />
          <Route path='/log' element={<Log />} />
          <Route path='/fabrics' element={<FabricNumbers />} />
          <Route path='/upload' element={<UploadFabricNumbers />} />
          <Route path='/files-creation/:fabricNumber/:empId/:status' element={<FabricNumberDetails />} />
        </Routes>
      </BrowserRouter>
    </ColorContextProvider>
  )
}

export default App
