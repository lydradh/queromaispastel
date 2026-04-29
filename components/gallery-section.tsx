'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'

interface GalleryImage {
  src: string
  alt: string
  title: string
  description: string
}

const galleryImages: GalleryImage[] = [
  {
    src: '/images/foto1.jpeg',
    alt: 'Galeria 1',
    title: 'Ambiente aconchegante',
    description: 'Um espaço pensado para você relaxar e aproveitar'
  },
  {
    src: '/images/foto5.png',
    alt: 'Galeria 2',
    title: 'Nosso cantinho',
    description: 'Fácil de encontrar, impossível de esquecer'
  },
  {
    src: '/images/foto3.png',
    alt: 'Galeria 3',
    title: 'Nossa identidade',
    description: 'Um sabor que começa no visual e conquista no primeiro pedaço'
  }
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  return (
    <section className="py-16 px-4 md:px-8 bg-gradient-to-b from-pink-50 via-white to-orange-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-0 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-0 animate-pulse"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 font-serif">
            Mais que pastel, é uma experiência
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Do ambiente ao sabor, cada detalhe foi pensado pra surpreender você
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              {/* Image Container */}
              <div className="relative w-full h-64 sm:h-72 md:h-80 overflow-hidden bg-gray-200">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  priority={index === 0}
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <div className="text-center px-4">
                  <p className="text-white text-xl font-semibold mb-2">{image.title}</p>
                  <p className="text-pink-200 text-sm mb-2">{image.description}</p>
                  <p className="text-pink-200 text-xs">Clique para ampliar</p>
                </div>
              </div>

              {/* Border decoration */}
              <div className="absolute inset-0 border-4 border-pink-300 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[
            { icon: '📸', title: 'Ambiente aconchegante', description: 'Um espaço pensado para você relaxar e aproveitar' },
            { icon: '⭐', title: 'Nosso cantinho', description: 'Fácil de encontrar, impossível de esquecer' },
            { icon: '❤️', title: 'Nossa identidade', description: 'Um sabor que começa no visual e conquista no primeiro pedaço' }
          ].map((card, index) => (
            <div
              key={index}
              className="bg-white backdrop-blur-md bg-opacity-80 rounded-xl p-6 text-center border border-pink-100 hover:border-pink-300 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-xl"
            >
              <div className="text-4xl mb-3">{card.icon}</div>
              <h3 className="font-semibold text-gray-800 mb-2">{card.title}</h3>
              <p className="text-gray-600 text-sm">{card.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-96 md:max-h-[600px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-pink-300 transition-colors z-10"
            >
              <X size={32} />
            </button>

            {/* Modal Image */}
            <div className="relative w-full h-96 md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                className="object-cover"
              />
            </div>

            {/* Image Title */}
            <div className="text-center mt-6">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h3>
              <p className="text-pink-200 mb-3">{selectedImage.description}</p>
              <p className="text-pink-300 text-sm">Clique fora para fechar</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
