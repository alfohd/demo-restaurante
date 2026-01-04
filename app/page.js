'use client';

import React, { useState } from 'react';
import { Menu, X, Clock, MapPin, Phone, Mail, Star, ChefHat } from 'lucide-react';

export default function RestauranteGourmet() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('entradas');
  const [reservationForm, setReservationForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: '2'
  });

  const menuCategories = {
    entradas: [
      { name: 'Carpaccio de Res', desc: 'Láminas finas de res con rúcula, parmesano y aceite de trufa', price: '38.000', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop' },
      { name: 'Ceviche de Camarón', desc: 'Camarones frescos marinados en limón con aguacate y cilantro', price: '42.000', image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=400&h=300&fit=crop' },
      { name: 'Burrata con Tomates', desc: 'Queso burrata cremoso con tomates heritage y albahaca', price: '35.000', image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&h=300&fit=crop' }
    ],
    principales: [
      { name: 'Filet Mignon', desc: 'Lomo fino de res con reducción de vino tinto y papas gratinadas', price: '89.000', image: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=400&h=300&fit=crop' },
      { name: 'Salmón a la Plancha', desc: 'Salmón noruego con risotto de limón y espárragos', price: '78.000', image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=400&h=300&fit=crop' },
      { name: 'Pato Confitado', desc: 'Pierna de pato confitada con salsa de frutos rojos', price: '82.000', image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop' },
      
    ],
    postres: [
      { name: 'Tiramisú Clásico', desc: 'Capas de bizcocho, café y mascarpone', price: '28.000', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop' },
      { name: 'Tarta de Chocolate', desc: 'Chocolate belga con helado de vainilla', price: '32.000', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop' },
      { name: 'Crème Brûlée', desc: 'Crema catalana con azúcar caramelizada', price: '26.000', image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&h=300&fit=crop' }
    ],
    bebidas: [
      { name: 'Vino Tinto Reserva', desc: 'Selección de la casa', price: '45.000', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop' },
      { name: 'Cóctel Signature', desc: 'Creación especial del bartender', price: '28.000', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop' },
    ]
  };

  const gallery = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&h=400&fit=crop'
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleReservation = () => {
    if (reservationForm.name && reservationForm.email && reservationForm.phone && reservationForm.date && reservationForm.time) {
      alert(`¡Gracias ${reservationForm.name}! Tu reserva ha sido enviada. Te contactaremos pronto.`);
      setReservationForm({ name: '', email: '', phone: '', date: '', time: '', guests: '2' });
    } else {
      alert('Por favor completa todos los campos');
    }
  };

  return (
    <div className="bg-slate-950 text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-slate-950/95 backdrop-blur-lg border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <ChefHat className="text-orange-500" size={32} />
              <div>
                <div className="text-2xl font-bold text-orange-500">Saveur</div>
                <div className="text-xs text-gray-400 tracking-widest">GOURMET</div>
              </div>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('inicio')} className="hover:text-orange-500 transition">Inicio</button>
              <button onClick={() => scrollToSection('menu')} className="hover:text-orange-500 transition">Menú</button>
              <button onClick={() => scrollToSection('galeria')} className="hover:text-orange-500 transition">Galería</button>
              <button onClick={() => scrollToSection('reservas')} className="hover:text-orange-500 transition">Reservas</button>
              <button onClick={() => scrollToSection('contacto')} className="hover:text-orange-500 transition">Contacto</button>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950/98 backdrop-blur-lg border-t border-orange-500/20">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <button onClick={() => scrollToSection('inicio')} className="block w-full text-left py-2 hover:text-orange-500">Inicio</button>
              <button onClick={() => scrollToSection('menu')} className="block w-full text-left py-2 hover:text-orange-500">Menú</button>
              <button onClick={() => scrollToSection('galeria')} className="block w-full text-left py-2 hover:text-orange-500">Galería</button>
              <button onClick={() => scrollToSection('reservas')} className="block w-full text-left py-2 hover:text-orange-500">Reservas</button>
              <button onClick={() => scrollToSection('contacto')} className="block w-full text-left py-2 hover:text-orange-500">Contacto</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop" 
            alt="Restaurant"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/50 to-slate-950"></div>
        </div>

        <div className="relative z-10 text-center px-4 space-y-6">
          <h1 className="text-6xl sm:text-8xl font-bold mb-4">
            <span className="text-orange-500">Saveur</span>
            <span className="block text-4xl sm:text-5xl text-gray-300 mt-2 font-light">Gourmet</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto">
            Experiencia culinaria excepcional en el corazón de la ciudad
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <button 
              onClick={() => scrollToSection('menu')}
              className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-orange-500/50"
            >
              Ver Menú
            </button>
            <button 
              onClick={() => scrollToSection('reservas')}
              className="bg-slate-800 hover:bg-slate-700 px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-orange-500/30"
            >
              Reservar Mesa
            </button>
          </div>

          <div className="flex flex-wrap gap-8 justify-center mt-12 text-sm">
            <div className="flex items-center gap-2">
              <Clock size={20} className="text-orange-500" />
              <span>Lun - Dom: 12:00 - 23:00</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={20} className="text-orange-500" />
              <span>Calle 85 #12-34, Bogotá</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={20} className="text-orange-500" />
              <span>+57 301 234 5678</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-4 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-orange-500">
                Nuestra Pasión
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                En Saveur Gourmet, cada plato es una obra maestra creada con ingredientes frescos y locales. 
                Nuestro chef ejecutivo combina técnicas clásicas francesas con toques contemporáneos para 
                ofrecerte una experiencia gastronómica inolvidable.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Desde 2015, hemos sido reconocidos como uno de los mejores restaurantes de la ciudad, 
                manteniendo siempre nuestro compromiso con la excelencia y la innovación culinaria.
              </p>
              <div className="flex gap-4 mt-6">
                <div className="flex items-center gap-2 text-orange-500">
                  <Star fill="currentColor" size={20} />
                  <span className="font-semibold">4.9/5</span>
                </div>
                <span className="text-gray-400">+500 reseñas</span>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=700&fit=crop" 
                alt="Chef"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-orange-600 text-white p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-bold">8+</div>
                <div className="text-sm">Años de experiencia</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-20 px-4 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Nuestro <span className="text-orange-500">Menú</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Descubre nuestra selección de platos cuidadosamente elaborados
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.keys(menuCategories).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold capitalize transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 shadow-lg'
                    : 'bg-slate-800 hover:bg-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuCategories[selectedCategory].map((item, idx) => (
              <div key={idx} className="group bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:scale-105">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
                  <div className="absolute bottom-4 right-4 bg-orange-600 text-white px-4 py-2 rounded-full font-bold">
                    ${item.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-orange-500 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="galeria" className="py-20 px-4 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="text-orange-500">Galería</span>
            </h2>
            <p className="text-gray-400">Una probada visual de nuestra propuesta gastronómica</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((img, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-xl aspect-video cursor-pointer">
                <img 
                  src={img} 
                  alt={`Gallery ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservations */}
      <section id="reservas" className="py-20 px-4 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Reserva tu <span className="text-orange-500">Mesa</span>
            </h2>
            <p className="text-gray-400">Asegura tu lugar en una experiencia culinaria única</p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-8 border border-orange-500/20">
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Nombre completo"
                  value={reservationForm.name}
                  onChange={(e) => setReservationForm({...reservationForm, name: e.target.value})}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Correo electrónico"
                  value={reservationForm.email}
                  onChange={(e) => setReservationForm({...reservationForm, email: e.target.value})}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <input
                type="tel"
                placeholder="Teléfono"
                value={reservationForm.phone}
                onChange={(e) => setReservationForm({...reservationForm, phone: e.target.value})}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
              />

              <div className="grid md:grid-cols-3 gap-6">
                <input
                  type="date"
                  value={reservationForm.date}
                  onChange={(e) => setReservationForm({...reservationForm, date: e.target.value})}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                />
                <input
                  type="time"
                  value={reservationForm.time}
                  onChange={(e) => setReservationForm({...reservationForm, time: e.target.value})}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                />
                <select
                  value={reservationForm.guests}
                  onChange={(e) => setReservationForm({...reservationForm, guests: e.target.value})}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                >
                  <option value="1">1 persona</option>
                  <option value="2">2 personas</option>
                  <option value="3">3 personas</option>
                  <option value="4">4 personas</option>
                  <option value="5">5 personas</option>
                  <option value="6+">6+ personas</option>
                </select>
              </div>

              <button
                onClick={handleReservation}
                className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-orange-500/50"
              >
                Confirmar Reserva
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="py-20 px-4 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Visítanos
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-orange-500 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Dirección</div>
                    <div className="text-gray-400">Calle 85 #12-34, Zona T<br />Bogotá, Colombia</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-orange-500 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Horario</div>
                    <div className="text-gray-400">
                      Lunes - Jueves: 12:00 - 22:00<br />
                      Viernes - Sábado: 12:00 - 23:00<br />
                      Domingo: 12:00 - 21:00
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-orange-500 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Teléfono</div>
                    <div className="text-gray-400">+57 301 234 5678</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="text-orange-500 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Email</div>
                    <div className="text-gray-400">reservas@saveurgourmet.com</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <MapPin size={48} className="mx-auto mb-4 text-orange-500" />
                <p>Mapa interactivo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 px-4 border-t border-orange-500/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <ChefHat className="text-orange-500" size={32} />
                <div>
                  <div className="text-xl font-bold text-orange-500">Saveur</div>
                  <div className="text-xs text-gray-400">GOURMET</div>
                </div>
              </div>
              <p className="text-gray-400">
                Experiencia culinaria excepcional en el corazón de Bogotá
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-4 text-orange-500">Enlaces</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-orange-500 cursor-pointer transition">Menú</div>
                <div className="hover:text-orange-500 cursor-pointer transition">Reservas</div>
                <div className="hover:text-orange-500 cursor-pointer transition">Eventos</div>
                <div className="hover:text-orange-500 cursor-pointer transition">Contacto</div>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4 text-orange-500">Síguenos</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-orange-500 cursor-pointer transition">Instagram</div>
                <div className="hover:text-orange-500 cursor-pointer transition">Facebook</div>
                <div className="hover:text-orange-500 cursor-pointer transition">TikTok</div>
              </div>
            </div>
          </div>

          <div className="text-center text-gray-400 pt-8 border-t border-slate-800">
            <p>© 2024 Saveur Gourmet. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}