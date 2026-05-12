import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, Check, RotateCcw } from 'lucide-react';

interface CameraCaptureProps {
  onImageSave: (base64Image: string) => void;
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({ onImageSave }) => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  
  // Drawing state
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPos, setStartPos] = useState<{x: number, y: number} | null>(null);

  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setImageSrc(imageSrc);
      setSaved(false);
      
      if (imageSrc) {
        const img = new Image();
        img.src = imageSrc;
        img.onload = () => {
          if (canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d');
            if (ctx) {
              canvasRef.current.width = img.width;
              canvasRef.current.height = img.height;
              ctx.drawImage(img, 0, 0);
            }
          }
        };
      }
    }
  }, [webcamRef]);

  const retake = () => {
    setImageSrc(null);
    setSaved(false);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    setStartPos({
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    });
    setIsDrawing(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !startPos || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const currentX = (clientX - rect.left) * scaleX;
    const currentY = (clientY - rect.top) * scaleY;
    
    const img = new Image();
    img.src = imageSrc as string;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
    
    ctx.beginPath();
    ctx.moveTo(startPos.x, startPos.y);
    ctx.lineTo(currentX, currentY);
    ctx.strokeStyle = '#ef4444'; // Tailwind red-500
    ctx.lineWidth = 4;
    ctx.stroke();
    
    // Add text for measure (mocked text)
    const midX = (startPos.x + currentX) / 2;
    const midY = (startPos.y + currentY) / 2;
    ctx.font = '30px Arial';
    ctx.fillStyle = '#facc15'; // yellow-400
    ctx.fillText('Medida', midX, midY - 10);
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const handleSave = () => {
    if (canvasRef.current) {
      const finalImage = canvasRef.current.toDataURL('image/jpeg');
      onImageSave(finalImage);
      setSaved(true);
    }
  };

  const videoConstraints = {
    facingMode: "environment"
  };

  return (
    <div style={{ margin: '10px 0', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '15px', background: '#f8fafc' }}>
      <h3 style={{ margin: '0 0 10px 0', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Camera size={18} /> Fotografías con Medidas
      </h3>
      
      {!imageSrc ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={videoConstraints}
            style={{ width: '100%', borderRadius: '6px', background: '#000', maxHeight: '400px', objectFit: 'cover' }}
          />
          <button onClick={capture} style={{ width: '100%', padding: '12px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
            Capturar Foto
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {!saved && <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>Dibuja líneas arrastrando el dedo para anotar medidas.</p>}
          <div style={{ position: 'relative', width: '100%' }}>
            <canvas
              ref={canvasRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseOut={handleMouseUp}
              onTouchStart={handleMouseDown}
              onTouchMove={handleMouseMove}
              onTouchEnd={handleMouseUp}
              style={{ width: '100%', touchAction: 'none', border: '1px solid #e2e8f0', borderRadius: '6px', opacity: saved ? 0.8 : 1 }}
            />
            {saved && (
              <div style={{ position: 'absolute', top: '10px', right: '10px', background: '#22c55e', color: 'white', padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                ✓ Guardado
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px', width: '100%' }}>
            <button onClick={retake} style={{ flex: 1, padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px' }}>
              <RotateCcw size={16} /> Reintentar
            </button>
            {!saved && (
              <button onClick={handleSave} style={{ flex: 1, padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', background: '#22c55e', color: 'white', border: 'none', borderRadius: '6px' }}>
                <Check size={16} /> Fijar
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
