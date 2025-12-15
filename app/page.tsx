"use client"
import React, { useState, useEffect } from 'react';
import { Menu, X, Heart, Users, Droplets, TreePine, Leaf, Mail, Phone, MapPin, Facebook, Instagram, ChevronRight, Calendar, User, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from './blog/page';
  const featuredPost = blogPosts[0];

const EcoAmigosLanding = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id:any) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setMenuOpen(false);
    }
  };

 

  const stats = [
    { icon: Users, number: "31", label: "Miembros Activos" },
    { icon: TreePine, number: "2024", label: "Año de Fundación" },
    { icon: Droplets, number: "15+", label: "Campañas Realizadas" },
    { icon: Heart, number: "100%", label: "Compromiso Social" }
  ];

  const activities = [
    {
      icon: Users,
      title: "Educación Ambiental",
      description: "Talleres y charlas en escuelas para concientizar sobre el cuidado del medio ambiente y fortalecer valores."
    },
    {
      icon: Droplets,
      title: "Campañas de Limpieza",
      description: "Jornadas de limpieza en espacios públicos, ríos y áreas naturales de nuestra comunidad."
    },
    {
      icon: TreePine,
      title: "Reforestación",
      description: "Jornadas de plantación de árboles nativos para restaurar y proteger nuestros ecosistemas locales."
    },
    {
      icon: Leaf,
      title: "Reciclaje Creativo",
      description: "Proyectos de reciclaje y reutilización de materiales para reducir residuos y fomentar la creatividad."
    },
    {
      icon: Heart,
      title: "Sensibilización Animal",
      description: "Actividades de protección y cuidado de animales, promoviendo el respeto por todas las formas de vida."
    },
    {
      icon: Users,
      title: "Prevención Social",
      description: "Ofrecemos un espacio seguro para jóvenes, alejándolos de peligros como la drogadicción y el alcoholismo."
    }
  ];

  return (
    <div className="min-h-screen from-emerald-500  to-white"  
    >
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('inicio')}>
              <Image src="/images/fotos/logoecoamigos.jpg" alt="EcoAmigos" className="w-12 h-12 rounded-full object-cover"  width={200} height={200}/>
              
              <div>
                <h1 className="text-2xl font-bold text-emerald-800">EcoAmigos</h1>
                <p className="text-xs text-emerald-600">Morropón, Piura</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['inicio', 'nosotros'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize font-medium transition-colors ${
                    activeSection === item ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'
                  }`}
                >
                  {item}
                </button>
              ))
              }
                 <Link href='/gallery' className='mt-2'>
               <button
              
                  className={`capitalize font-medium transition-colors ${
                    'text-gray-700 hover:text-emerald-600'
                  }`}
                >
                  Galleria
                </button>
               </Link> 
                <Link href='/blog' className='mt-2'>
               <button
              
                  className={`capitalize font-medium transition-colors ${
                    'text-gray-700 hover:text-emerald-600'
                  }`}
                >
                  Blog
                </button>
                
               </Link> 
              <button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all">
                Únete
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              {['inicio', 'nosotros'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left capitalize font-medium text-gray-700 hover:text-emerald-600 py-2"
                >
                  {item}
                </button>
              ))}
                  <Link href='/gallery' className='mt-2'>
               <button
              
                  className={`capitalize font-medium transition-colors ${
                    'text-gray-700 hover:text-emerald-600'
                  }`}
                >
                  Galleria
                </button>
                
               </Link> 
                 <Link href='/blog' className='mt-2'>
               <button
              
                  className={`capitalize font-medium transition-colors ${
                    'text-gray-700 hover:text-emerald-600'
                  }`}
                >
                  Blog
                </button>
                
               </Link> 
              <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-full">
                Únete
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
                🌱 Organización Juvenil Acreditada
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Jóvenes Unidos por un
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600"> Morropón Sostenible</span>
              </h1>
              <p className="text-xl text-gray-600">
                Somos una organización juvenil sin fines de lucro, acreditada por la Secretaría Nacional de la Juventud, comprometida con la protección del medio ambiente y el fortalecimiento de valores en nuestra comunidad.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => scrollToSection('nosotros')} className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all flex items-center gap-2">
                  Conoce Más
                  <ChevronRight size={20} />
                </button>
                <button onClick={() => scrollToSection('contacto')} className="border-2 border-emerald-600 text-emerald-600 px-8 py-4 rounded-full font-semibold hover:bg-emerald-50 transition-all">
                  Contáctanos
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-3xl transform rotate-3 opacity-20"></div>
              <Image
                src="/images/fotos/IMG_8181.JPG"
                alt="Voluntarios plantando árboles"
                width={1000}
                height={1000}
                className="relative rounded-3xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Heart className="text-emerald-600" size={32} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">31</p>
                    <p className="text-sm text-gray-600">Miembros</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-emerald-600" size={32} />
                </div>
                <p className="text-3xl font-bold text-gray-900">{stat.number}</p>
                <p className="text-sm text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nuestra Historia
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fundada el 6 de septiembre de 2024, EcoAmigos de Morropón nació del sueño de dos jóvenes visionarias que inspiraron un movimiento de cambio en nuestra comunidad.
            </p>
          </div>

          {/* Founders Section */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-8 md:p-12 mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">El Comienzo</h3>
                <p className="text-lg text-gray-700 mb-4">
                  Todo comenzó con <span className="font-bold text-emerald-600">Flora Isabel Tocto Correa</span> y <span className="font-bold text-emerald-600">Fiorella Noemí Ortega López</span>, dos jóvenes que compartían una visión: proteger el medio ambiente y fortalecer los valores en nuestra juventud.
                </p>
                <p className="text-lg text-gray-700 mb-4">
                  Con su liderazgo inspirador, lograron sumar a siete compañeros más, conformando el grupo inicial de nueve integrantes. Hoy somos <span className="font-bold text-emerald-600">31 adolescentes y jóvenes</span> comprometidos con el cambio.
                </p>
                <p className="text-lg text-gray-700">
                  El <span className="font-bold">15 de agosto de 2024</span>, la Secretaría Nacional de la Juventud del Ministerio de Educación nos acreditó oficialmente, quedando inscritos en el <span className="font-bold">Registro Nacional de Organizaciones Juveniles</span>.
                </p>
              </div>
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Calendar className="text-emerald-600" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Fecha de Fundación</p>
                      <p className="text-xl font-bold text-gray-900">6 de Septiembre 2024</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Users className="text-emerald-600" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Miembros Fundadores</p>
                      <p className="text-xl font-bold text-gray-900">9 Jóvenes Visionarios</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Heart className="text-emerald-600" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Miembros Actuales</p>
                      <p className="text-xl font-bold text-gray-900">31 Jóvenes Comprometidos</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900">Nuestra Misión</h3>
              <p className="text-lg text-gray-600">
                Construir una verdadera cultura ecológica en Morropón a través de la educación ambiental, campañas de limpieza, reforestación, reciclaje creativo y sensibilización animal.
              </p>
              <p className="text-lg text-gray-600">
                Creemos firmemente que la juventud es motor de cambio y que, con compromiso y unidad, podemos transformar nuestro distrito en un lugar más limpio, verde y sostenible.
              </p>
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl border-l-4 border-amber-500">
                <h4 className="font-bold text-amber-800 mb-3">Un Camino de Esperanza</h4>
                <p className="text-gray-700">
                  Estamos convencidos de que pertenecer a organizaciones juveniles no solo fortalece valores y liderazgo, sino que también ofrece un camino de esperanza frente a los peligros que acechan a nuestra juventud, como la drogadicción, el alcoholismo y otros prejuicios sociales.
                </p>
              </div>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl">
                <h4 className="font-bold text-emerald-800 mb-3">Nuestros Valores</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">✓</span>
                    <span><strong>Disciplina:</strong> Constancia en nuestras acciones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">✓</span>
                    <span><strong>Respeto:</strong> Por la naturaleza y las personas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">✓</span>
                    <span><strong>Solidaridad:</strong> Apoyo mutuo y comunitario</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">✓</span>
                    <span><strong>Trabajo en equipo:</strong> Unidos somos más fuertes</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800"
                alt="Grupo de voluntarios"
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800"
                alt="Educación ambiental"
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
            </div>
          </div>

          {/* Activities Grid */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Nuestras Acciones Principales
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {activities.map((activity, idx) => (
                <div key={idx} className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl hover:shadow-xl transition-all group">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <activity.icon className="text-emerald-600" size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{activity.title}</h4>
                  <p className="text-gray-600">{activity.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nuestro Trabajo en Acción
            </h2>
            <p className="text-xl text-gray-600">
              Algunas imágenes de nuestras actividades y logros
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "/images/actividades/92c906ac-5660-4944-b98f-7454343e809e.jpg",
              "/images/actividades/989bb848-b1c1-405f-a5f8-d21ebc9704cf.jpg",
               "/images/actividades/569403784_122185366658565022_9091714128860206006_n.jpg",
               "/images/actividades/570900685_122185856918565022_1280466648097276439_n.jpg",
              "/images/actividades/dafe0b6f-b8b2-4856-ba65-5585069e7900.jpg",
               "/images/actividades/f5cf5979-f746-4cdd-a527-b7006ab58285.jpg",
            ].map((img, idx) => (
            <Link href='/gallery' key={idx}>
              <div key={idx} className="relative overflow-hidden rounded-2xl group cursor-pointer">
                <img
                  src={img}
                  alt={`Galería ${idx + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white font-semibold">Ver más</p>
                </div>
              </div>
            </Link>
            ))}
          </div>
        </div>
      </section>

   
      {/* Featured Post */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Destacado</h2>
          <div className="grid md:grid-cols-2 gap-8 bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="relative h-96 md:h-auto">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Destacado
                </span>
              </div>
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar size={16} />
                  {featuredPost.date}
                </span>
                <span className="flex items-center gap-1">
                  <User size={16} />
                  {featuredPost.author}
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {featuredPost.title}
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-6 mb-6">
                <span className="flex items-center gap-2 text-gray-600">
                  <Heart size={20} className="text-red-500" />
                  {featuredPost.likes}
                </span>
                <span className="flex items-center gap-2 text-gray-600">
                  <MessageCircle size={20} className="text-blue-500" />
                  {featuredPost.comments}
                </span>
              </div>
              <button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all inline-flex items-center gap-2 w-fit">
                Leer Artículo Completo
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>


    
      {/* Footer */}
      <footer className="bg-linear-to-br from-emerald-400 to-teal-600  text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <Image src="/images/fotos/logoecoamigos.jpg" alt="EcoAmigos" className="w-12 h-12 rounded-full object-cover"  width={200} height={200}/>

                </div>
                <div>
                  <h3 className="text-xl font-bold">EcoAmigos</h3>
                  <p className="text-sm text-emerald-200">Morropón, Piura</p>
                </div>
              </div>
              <p className="text-emerald-100">
                Trabajando juntos por un futuro más verde y sostenible para nuestra comunidad.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Enlaces Rápidos</h4>
              <div className="space-y-2">
                {['Inicio', 'Nosotros', 'Blog'].map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="block text-emerald-100 hover:text-white transition-colors"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className=" pt-8 text-center text-emerald-200">
            <p>© 2024 EcoAmigos de Morropón. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EcoAmigosLanding;