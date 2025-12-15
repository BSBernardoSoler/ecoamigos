import React from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react';
interface NavProps{
 scrollToSection:(id: any) => void;
 scrolled:boolean
 activeSection:string
 menuOpen:boolean
 setMenuOpen:React.Dispatch<React.SetStateAction<boolean>>

}
export default function nav({scrollToSection,scrolled,activeSection,menuOpen,setMenuOpen}: NavProps) {
  return (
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
              {['inicio', 'nosotros', 'blog', 'contacto'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize font-medium transition-colors ${
                    activeSection === item ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'
                  }`}
                >
                  {item}
                </button>
              ))}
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
              {['inicio', 'nosotros', 'blog', 'contacto'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left capitalize font-medium text-gray-700 hover:text-emerald-600 py-2"
                >
                  {item}
                </button>
              ))}
              <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-full">
                Únete
              </button>
            </div>
          </div>
        )}
      </nav>

  )
}
