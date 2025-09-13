import React, { useState, useRef, useEffect } from 'react';
import { Fade } from 'react-awesome-reveal';

interface AnimatedBannerProps {
  onContactClick: () => void;
}

export const AnimatedBanner: React.FC<AnimatedBannerProps> = ({ onContactClick }) => {
  const [isVisible, setVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSrc = "./assets/ejecutive.mp4"; // Ruta corregida

  const handleVisibilityChange = (inView: boolean) => {
    if (inView && !isVisible) {
      setVisible(true);
    }
  };

  // Controlar la reproducción del video cuando el componente es visible
  useEffect(() => {
    if (isVisible && videoRef.current) {
      // Configurar la velocidad de reproducción a 0.5 (cámara lenta)
      videoRef.current.playbackRate = 0.5;
      
      videoRef.current.play().catch(error => {
        console.log("Error al reproducir el video:", error);
      });
    }
  }, [isVisible]);

  return (
    <section className="py-10">
      <div className="container mx-auto px-6">
        <Fade triggerOnce onVisibilityChange={handleVisibilityChange}>
          <div className="relative bg-slate-900 border border-slate-700/50 rounded-2xl shadow-lg overflow-hidden h-96 md:h-[500px]">
            {/* Video de fondo en cámara lenta */}
            <div className="absolute inset-0 w-full h-full">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                style={{ filter: 'brightness(0.85)' }} // Ajuste para mejorar contraste con texto
              >
                <source src={videoSrc} type="video/mp4" />
                Tu navegador no soporta videos HTML5.
              </video>
            </div>
            
            {/* Overlay para mejorar la legibilidad del texto */}
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px]" />

            {/* Contenido */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center h-full p-12 md:p-20">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                Transforma tu Flujo de Trabajo. <br />
                <span className="text-cyan-400">Eleva tu Productividad.</span>
              </h2>
              
              <button 
                onClick={onContactClick} 
                className="bg-cyan-400 text-slate-900 font-bold py-3 px-8 rounded-2xl text-lg hover:bg-cyan-300 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Descubrir Automatización
              </button>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
};