"use client"
import React, { useState } from 'react';
import { X, ArrowLeft, ChevronLeft, ChevronRight, Download, Share2, Heart, Calendar, MapPin, Users, Leaf, ZoomIn } from 'lucide-react';
export interface Imagen {
  id: number;
  url: string;
  title: string;
  category: string;
  date: string;
  location: string;
  description: string;
  likes: number;
  participants: number;
}
import Image from 'next/image';

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [selectedImage, setSelectedImage] = useState<Imagen|null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = [
    { id: 'todas', label: 'Todas', count: 24 },
    { id: 'reforestacion', label: 'Reforestación', count: 8 },
    { id: 'limpieza', label: 'Limpieza', count: 6 },
    { id: 'educacion', label: 'Educación', count: 5 },
    { id: 'eventos', label: 'Eventos', count: 5 }
  ];

  const galleryImages : Imagen[]= [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200",
      title: "Primera Jornada de Reforestación",
      category: "reforestacion",
      date: "20 Oct 2024",
      location: "Laderas de Morropón",
      description: "31 jóvenes plantando 150 árboles nativos en nuestro primer gran evento.",
      likes: 89,
      participants: 31
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1200",
      title: "Equipo Fundador",
      category: "eventos",
      date: "6 Sep 2024",
      location: "Plaza de Morropón",
      description: "Los 9 miembros fundadores en el día del nacimiento de EcoAmigos.",
      likes: 124,
      participants: 9
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=1200",
      title: "Limpieza del Río",
      category: "limpieza",
      date: "12 Nov 2024",
      location: "Río de Morropón",
      description: "200kg de residuos recolectados en 2km de orillas del río.",
      likes: 156,
      participants: 45
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200",
      title: "Taller en Escuela San Miguel",
      category: "educacion",
      date: "5 Nov 2024",
      location: "Escuela San Miguel",
      description: "Educación ambiental con 80 estudiantes entusiastas.",
      likes: 98,
      participants: 15
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200",
      title: "Árboles Creciendo",
      category: "reforestacion",
      date: "15 Nov 2024",
      location: "Zona Reforestada",
      description: "Seguimiento a los árboles plantados hace un mes.",
      likes: 76,
      participants: 12
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=1200",
      title: "Reciclaje Creativo",
      category: "educacion",
      date: "8 Dic 2024",
      location: "Centro Cultural",
      description: "Taller de transformación de residuos en arte.",
      likes: 92,
      participants: 28
    },
    {
      id: 7,
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
      title: "Naturaleza de Morropón",
      category: "reforestacion",
      date: "22 Oct 2024",
      location: "Bosque Local",
      description: "La belleza natural que trabajamos por proteger.",
      likes: 134,
      participants: 8
    },
    {
      id: 8,
      url: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1200",
      title: "Campaña de Sensibilización Animal",
      category: "eventos",
      date: "10 Dic 2024",
      location: "Parque Central",
      description: "Stand informativo sobre cuidado de animales.",
      likes: 67,
      participants: 18
    },
    {
      id: 9,
      url: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1200",
      title: "Reunión de Equipo",
      category: "eventos",
      date: "1 Dic 2024",
      location: "Sede EcoAmigos",
      description: "Planificación de actividades del mes de diciembre.",
      likes: 54,
      participants: 31
    },
    {
      id: 10,
      url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200",
      title: "Acreditación Oficial",
      category: "eventos",
      date: "15 Ago 2024",
      location: "Morropón",
      description: "Celebrando nuestro reconocimiento oficial por SENAJU.",
      likes: 178,
      participants: 20
    },
    {
      id: 11,
      url: "https://images.unsplash.com/photo-1569163139394-de4798aa62b0?w=1200",
      title: "Limpieza de Plaza",
      category: "limpieza",
      date: "18 Nov 2024",
      location: "Plaza Principal",
      description: "Jornada comunitaria de limpieza urbana.",
      likes: 82,
      participants: 35
    },
    {
      id: 12,
      url: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=1200",
      title: "Plantación en Grupo",
      category: "reforestacion",
      date: "25 Oct 2024",
      location: "Zona Verde",
      description: "Trabajo en equipo plantando especies nativas.",
      likes: 95,
      participants: 31
    },
    {
      id: 13,
      url: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200",
      title: "Taller de Compostaje",
      category: "educacion",
      date: "14 Dic 2024",
      location: "Huerto Comunitario",
      description: "Enseñando a crear abono orgánico desde casa.",
      likes: 71,
      participants: 22
    },
    {
      id: 14,
      url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200",
      title: "Bosque Protegido",
      category: "reforestacion",
      date: "28 Oct 2024",
      location: "Zona de Conservación",
      description: "Área natural que vigilamos y protegemos.",
      likes: 112,
      participants: 15
    },
    {
      id: 15,
      url: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=1200",
      title: "Limpieza de Carretera",
      category: "limpieza",
      date: "2 Dic 2024",
      location: "Carretera Principal",
      description: "Removiendo residuos de las vías principales.",
      likes: 63,
      participants: 25
    },
    {
      id: 16,
      url: "https://images.unsplash.com/photo-1524169358666-79f22534bc6e?w=1200",
      title: "Charla en Colegio",
      category: "educacion",
      date: "19 Nov 2024",
      location: "Colegio Nacional",
      description: "Presentación sobre el cambio climático a adolescentes.",
      likes: 88,
      participants: 10
    }
  ];

  const filteredImages = galleryImages.filter(img => 
    selectedCategory === 'todas' || img.category === selectedCategory
  );

  const openLightbox = (image:any, index:any) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % filteredImages.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(filteredImages[prevIndex]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Header/Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
              <Image src="/images/fotos/logoecoamigos.jpg" alt="EcoAmigos" className="w-12 h-12 rounded-full object-cover"  width={200} height={200}/>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-emerald-800">Galería EcoAmigos</h1>
                <p className="text-xs text-emerald-600">Nuestras Memorias</p>
              </div>
            </div>
            <a href="/" className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition-colors">
              <ArrowLeft size={20} />
              <span className="hidden sm:inline">Volver al Inicio</span>
            </a>
          </div>
        </div>
      </nav>

   

      {/* Stats Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">{galleryImages.length}</div>
              <div className="text-gray-700 font-medium">Fotografías</div>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">15+</div>
              <div className="text-gray-700 font-medium">Eventos</div>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">31</div>
              <div className="text-gray-700 font-medium">Miembros</div>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">3</div>
              <div className="text-gray-700 font-medium">Meses Activos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-emerald-500'
                }`}
              >
                {category.label}
                <span className="ml-2 text-sm opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {selectedCategory === 'todas' ? 'Todas las Imágenes' : `${categories.find(c => c.id === selectedCategory)?.label}`}
            </h2>
            <p className="text-gray-600 mt-2">{filteredImages.length} fotografías</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer bg-white"
                onClick={() => openLightbox(image, index)}
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                    <div className="p-6 w-full">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white text-sm flex items-center gap-1">
                          <Calendar size={14} />
                          {image.date}
                        </span>
                        <ZoomIn className="text-white" size={20} />
                      </div>
                      <h3 className="text-white font-bold text-lg mb-1">{image.title}</h3>
                      <p className="text-white/90 text-sm flex items-center gap-1">
                        <MapPin size={14} />
                        {image.location}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-emerald-600 px-3 py-1 rounded-full text-xs font-semibold capitalize">
                      {categories.find(c => c.id === image.category)?.label}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Heart size={16} className="text-red-500" />
                        {image.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={16} className="text-emerald-600" />
                        {image.participants}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-10 py-4 rounded-full font-semibold hover:shadow-xl transition-all">
              Cargar Más Imágenes
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-emerald-400 transition-colors z-10"
          >
            <X size={36} />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-emerald-400 transition-colors bg-black/50 p-3 rounded-full"
          >
            <ChevronLeft size={36} />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-emerald-400 transition-colors bg-black/50 p-3 rounded-full"
          >
            <ChevronRight size={36} />
          </button>

          <div className="max-w-6xl w-full max-h-[90vh] flex flex-col">
            <div className="flex-1 flex items-center justify-center mb-6">
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
              />
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-white">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
                  <p className="text-emerald-200 mb-4">{selectedImage.description}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="flex items-center gap-2">
                      <Calendar size={16} />
                      {selectedImage.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin size={16} />
                      {selectedImage.location}
                    </span>
                    <span className="flex items-center gap-2">
                      <Users size={16} />
                      {selectedImage.participants} participantes
                    </span>
                    <span className="flex items-center gap-2">
                      <Heart size={16} className="text-red-400" />
                      {selectedImage.likes} me gusta
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 ml-4">
                  <button className="p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
                    <Download size={20} />
                  </button>
                  <button className="p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
                    <Share2 size={20} />
                  </button>
                </div>
              </div>

              <div className="text-center text-sm text-emerald-200">
                Imagen {currentImageIndex + 1} de {filteredImages.length}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-br from-emerald-900 to-teal-900 text-white py-12 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <Leaf className="text-emerald-600" size={24} />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold">EcoAmigos</h3>
              <p className="text-sm text-emerald-200">Morropón, Piura</p>
            </div>
          </div>
          <p className="text-emerald-100 mb-4">
            Cada fotografía cuenta una historia de compromiso y transformación
          </p>
          <div className="border-t border-emerald-700 pt-6 mt-6">
            <p className="text-emerald-200">© 2024 EcoAmigos de Morropón. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GalleryPage;