"use client"
import { useState } from 'react';
import { Calendar, User,  Search, ChevronRight, ArrowLeft, Heart, MessageCircle, Leaf } from 'lucide-react';
import Image from 'next/image';
  export const blogPosts = [
    {
      id: 1,
      title: "Fundación de EcoAmigos: Un Sueño Hecho Realidad",
      date: "6 Sep 2024",
      author: "Flora Isabel & Fiorella Noemí",
      category: "noticias",
      image: "/images/fotos/IMG_8197.JPG",
      excerpt: "El 6 de septiembre de 2024 marcó el inicio de un movimiento que transformará Morropón. Flora Isabel Tocto Correa y Fiorella Noemí Ortega López, dos jóvenes visionarias, fundaron EcoAmigos con un grupo inicial de 9 personas comprometidas.",
      content: "Conoce la historia completa de cómo nació nuestra organización y los desafíos que enfrentamos en nuestros primeros días...",
      tags: ["fundación", "historia", "jóvenes"],
      likes: 45,
      comments: 12
    },
    {
      id: 2,
      title: "Acreditación Oficial: Reconocimiento Nacional",
      date: "15 Ago 2024",
      author: "EcoAmigos Team",
      category: "noticias",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
      excerpt: "La Secretaría Nacional de la Juventud del Ministerio de Educación nos otorgó la acreditación oficial, quedando inscritos en el Registro Nacional de Organizaciones Juveniles.",
      content: "Este reconocimiento valida nuestro compromiso con la juventud y el medio ambiente...",
      tags: ["acreditación", "oficial", "SENAJU"],
      likes: 67,
      comments: 18
    },
    {
      id: 3,
      title: "Primera Jornada de Reforestación en las Laderas",
      date: "20 Oct 2024",
      author: "Carlos Ruiz",
      category: "reforestacion",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800",
      excerpt: "Nuestra primera gran acción: plantamos 150 árboles nativos en las laderas de Morropón. Los 31 miembros trabajamos juntos desde el amanecer.",
      content: "Un día lleno de tierra, sudor y sonrisas. Cada árbol plantado representa esperanza para nuestro futuro...",
      tags: ["reforestación", "árboles", "comunidad"],
      likes: 89,
      comments: 24
    },
    {
      id: 4,
      title: "Taller de Educación Ambiental en la Escuela San Miguel",
      date: "5 Nov 2024",
      author: "María Fernanda",
      category: "educacion",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800",
      excerpt: "Compartimos conocimientos sobre reciclaje y cuidado del agua con más de 80 estudiantes de primaria. Sus ojos brillaban de emoción al aprender.",
      content: "La educación es la semilla del cambio. Ver a los niños comprometerse con el planeta nos llena de esperanza...",
      tags: ["educación", "escuelas", "niños"],
      likes: 72,
      comments: 15
    },
    {
      id: 5,
      title: "Gran Limpieza del Río: 200kg de Residuos Recolectados",
      date: "12 Nov 2024",
      author: "EcoAmigos Team",
      category: "limpieza",
      image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800",
      excerpt: "Junto a voluntarios de toda la comunidad, limpiamos 2km de orillas del río. El resultado: 200 kilogramos de basura removida.",
      content: "Cada botella, cada bolsa plástica removida es un paso hacia un río más limpio...",
      tags: ["limpieza", "río", "voluntarios"],
      likes: 103,
      comments: 28
    },
    {
      id: 6,
      title: "Creciendo Juntos: De 9 a 31 Miembros",
      date: "1 Dic 2024",
      author: "Fiorella Noemí",
      category: "noticias",
      image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800",
      excerpt: "En solo tres meses, nuestra familia se ha triplicado. Cada nuevo miembro trae energía, ideas y compromiso con nuestra misión.",
      content: "El crecimiento de EcoAmigos demuestra que los jóvenes de Morropón quieren un cambio...",
      tags: ["crecimiento", "miembros", "comunidad"],
      likes: 94,
      comments: 31
    },
    {
      id: 7,
      title: "Taller de Reciclaje Creativo: Arte con Residuos",
      date: "8 Dic 2024",
      author: "Ana Lucía",
      category: "educacion",
      image: "https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=800",
      excerpt: "Transformamos botellas plásticas en maceteros, papel en cuadernos y latas en organizadores. El arte del reciclaje en su máxima expresión.",
      content: "Demostramos que la basura puede tener una segunda vida llena de belleza y utilidad...",
      tags: ["reciclaje", "creatividad", "arte"],
      likes: 78,
      comments: 19
    },
    {
      id: 8,
      title: "Campaña de Sensibilización Animal en el Parque Central",
      date: "10 Dic 2024",
      author: "Jorge Luis",
      category: "eventos",
      image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800",
      excerpt: "Instalamos stands informativos sobre el cuidado responsable de mascotas y animales callejeros. Más de 200 personas se acercaron.",
      content: "Proteger a los animales es parte fundamental de nuestra misión ambiental...",
      tags: ["animales", "sensibilización", "comunidad"],
      likes: 56,
      comments: 14
    }
  ];

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'todas', label: 'Todas', count: 12 },
    { id: 'eventos', label: 'Eventos', count: 5 },
    { id: 'educacion', label: 'Educación', count: 4 },
    { id: 'reforestacion', label: 'Reforestación', count: 3 },
    { id: 'limpieza', label: 'Limpieza', count: 2 },
    { id: 'noticias', label: 'Noticias', count: 3 }
  ];

  const featuredPost = blogPosts[0];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'todas' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Header/Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                <Image src="/images/fotos/logoecoamigos.jpg" alt="EcoAmigos" className="w-12 h-12 rounded-full object-cover"  width={200} height={200}/>
             
              </div>
              <div>
                <h1 className="text-2xl font-bold text-emerald-800">EcoAmigos Blog</h1>
                <p className="text-xs text-emerald-600">Morropón, Piura</p>
              </div>
            </div>
            <a href="/" className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition-colors">
              <ArrowLeft size={20} />
              <span className="hidden sm:inline">Volver al Inicio</span>
            </a>
          </div>
        </div>
      </nav>


      {/* Search and Filter Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar artículos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-full focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none text-lg"
              />
            </div>
          </div>

          {/* Categories */}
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

      {/* Blog Posts Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {selectedCategory === 'todas' ? 'Todas las Publicaciones' : `Categoría: ${categories.find(c => c.id === selectedCategory)?.label}`}
            </h2>
            <p className="text-gray-600 mt-2">{filteredPosts.length} artículos encontrados</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post) => (
              <article key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-emerald-600 px-3 py-1 rounded-full text-xs font-semibold capitalize">
                      {categories.find(c => c.id === post.category)?.label}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={14} />
                      {post.author}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-sm text-gray-600">
                        <Heart size={16} className="text-red-500" />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-1 text-sm text-gray-600">
                        <MessageCircle size={16} className="text-blue-500" />
                        {post.comments}
                      </span>
                    </div>
                    <button className="text-emerald-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all text-sm">
                      Leer más
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-10 py-4 rounded-full font-semibold hover:shadow-xl transition-all">
              Cargar Más Artículos
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            ¿Quieres recibir nuestras noticias?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Suscríbete a nuestro newsletter y mantente al día con todas nuestras actividades
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 outline-none text-lg"
            />
            <button className="bg-white text-emerald-600 px-8 py-4 rounded-full font-semibold hover:bg-emerald-50 transition-all whitespace-nowrap">
              Suscribirme
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-emerald-900 to-teal-900 text-white py-12 px-4 sm:px-6 lg:px-8">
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
            Organización juvenil sin fines de lucro, acreditada por la Secretaría Nacional de la Juventud
          </p>
          <div className="border-t border-emerald-700 pt-6 mt-6">
            <p className="text-emerald-200">© 2024 EcoAmigos de Morropón. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogPage;