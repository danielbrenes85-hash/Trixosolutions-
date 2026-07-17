import React, { useState } from 'react';

export default function GallerySection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const galleryImages = [
    {
      id: 1,
      src: '/images/Galeria 1.png',
      alt: 'Prevención de cáncer de mama',
      title: 'Autoexamen de Mama'
    },
    {
      id: 2,
      src: '/images/Galeria 2.png',
      alt: 'Salud preventiva integral',
      title: 'Chequeos Regulares'
    },
    {
      id: 3,
      src: '/images/Galeria 3.png',
      alt: 'Estilo de vida saludable',
      title: 'Hábitos Saludables'
    },
    {
      id: 4,
      src: '/images/Galeria 4 .png',
      alt: 'Comunidad en salud',
      title: 'Apoyo Comunitario'
    },
  ];

  return (
    <section className="relative py-20 bg-canvas-pink dark:bg-slate-950" id="galeria-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className="text-center mb-16 animate-fade-in-up"
        >
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-magenta-deep dark:text-pink-soft tracking-tight leading-tight mb-4">
            Galería de Recursos
          </h2>
          <p className="font-body text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            Explora nuestros materiales educativos sobre prevención y salud integral
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg dark:shadow-xl dark:shadow-slate-900/50 hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-900 cursor-pointer"
              onMouseEnter={() => setHoveredId(image.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                animation: `fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
              }}
            >
              {/* Image Container */}
              <div className="relative h-64 lg:h-72 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    hoveredId === image.id ? 'scale-110' : 'scale-100'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div
          className="flex justify-center mt-12 animate-fade-in-up"
          style={{
            animation: `fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards`,
            opacity: 0,
          }}
        >
          <button
            className="btn-brand-primary shadow-lg hover:shadow-xl hover:scale-105"
          >
            Ver todos los recursos
            <span className="ml-2">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
