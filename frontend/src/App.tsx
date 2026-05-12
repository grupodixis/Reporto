import { useState } from 'react'
import './App.css'

function App() {
  const [productType, setProductType] = useState('Ventanas')

  return (
    <div className="App" style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Reporto - Carpintería Metálica</h1>
      <p>Generación de Informes Técnicos Comerciales</p>
      
      <div style={{ marginTop: '20px' }}>
        <label>Tipo de Producto: </label>
        <select value={productType} onChange={(e) => setProductType(e.target.value)} style={{ padding: '5px', fontSize: '16px' }}>
          <option value="Ventanas">Ventanas</option>
          <option value="Puertas">Puertas</option>
          <option value="Cerramientos">Cerramientos</option>
          <option value="Barandillas">Barandillas</option>
        </select>
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <button style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px' }}>
          Generar Informe con IA
        </button>
      </div>
    </div>
  )
}

export default App
