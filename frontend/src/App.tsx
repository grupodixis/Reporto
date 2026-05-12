import { useState } from 'react'
import { CameraCapture } from './components/CameraCapture'
import { LocationPicker } from './components/LocationPicker'
import './App.css'

function App() {
  const [productType, setProductType] = useState('Ventanas')
  const [material, setMaterial] = useState('Aluminio')
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null)
  const [images, setImages] = useState<string[]>([])

  const handleImageSave = (base64: string) => {
    setImages(prev => [...prev, base64])
  }

  return (
    <div className="App" style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <header style={{ borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '24px', color: '#1e293b' }}>Reporto</h1>
        <p style={{ margin: '5px 0 0', fontSize: '14px', color: '#64748b' }}>Inspección de Carpintería Metálica</p>
      </header>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* Selectores Rápidos */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ fontSize: '14px', fontWeight: 'bold' }}>Tipo de Producto</label>
            <select value={productType} onChange={(e) => setProductType(e.target.value)} style={{ padding: '10px', fontSize: '16px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
              <option value="Ventanas">Ventanas</option>
              <option value="Puertas">Puertas</option>
              <option value="Cerramientos">Cerramientos</option>
              <option value="Barandillas">Barandillas</option>
            </select>
          </div>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ fontSize: '14px', fontWeight: 'bold' }}>Material</label>
            <select value={material} onChange={(e) => setMaterial(e.target.value)} style={{ padding: '10px', fontSize: '16px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
              <option value="Aluminio">Aluminio</option>
              <option value="PVC">PVC</option>
              <option value="Acero">Acero Inox.</option>
              <option value="Hierro">Hierro</option>
            </select>
          </div>
        </div>

        {/* GPS Location */}
        <LocationPicker onLocationSelect={setLocation} />

        {/* Camera and Measurement */}
        <CameraCapture onImageSave={handleImageSave} />
        
        {images.length > 0 && (
          <div style={{ fontSize: '14px', color: '#64748b', fontWeight: 'bold' }}>
            ✓ Fotografías adjuntadas: {images.length}
          </div>
        )}

      </div>
      
      <div style={{ marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
        <button style={{ width: '100%', padding: '15px', background: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
          Generar Informe Técnico (IA)
        </button>
      </div>
    </div>
  )
}

export default App
