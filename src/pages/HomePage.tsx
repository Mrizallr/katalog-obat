import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Shield, 
  BookOpen, 
  Users, 
  ArrowRight, 
  Microscope,
  FlaskConical,
  Pill,
  Star,
  CheckCircle,
  TrendingUp,
  Award,
  Zap,
  Heart,
  Globe
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const [currentStat, setCurrentStat] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Search,
      title: 'Pencarian AI-Powered',
      description: 'Teknologi pencarian canggih dengan AI untuk hasil yang lebih akurat dan relevan.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Shield,
      title: 'Verifikasi Medis',
      description: 'Setiap data telah diverifikasi oleh tim medis profesional dan ahli farmasi.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Zap,
      title: 'Update Real-time',
      description: 'Database yang selalu ter-update dengan informasi terbaru dari otoritas kesehatan.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Globe,
      title: 'Standar Global',
      description: 'Mengikuti standar WHO, FDA, dan BPOM untuk memastikan kualitas informasi.',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const stats = [
    { number: '2,500+', label: 'Jenis Obat Terdaftar', icon: Pill, color: 'text-blue-600' },
    { number: '150+', label: 'Kategori Lengkap', icon: BookOpen, color: 'text-green-600' },
    { number: '50K+', label: 'Pengguna Aktif', icon: Users, color: 'text-purple-600' },
    { number: '99.9%', label: 'Akurasi Data', icon: Award, color: 'text-orange-600' }
  ];

  const testimonials = [
    {
      name: 'Dr. Sarah Wijaya',
      role: 'Dokter Umum',
      content: 'Platform ini sangat membantu dalam memberikan informasi yang akurat kepada pasien tentang obat yang mereka konsumsi.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Apt. Michael Chen',
      role: 'Apoteker',
      content: 'Database yang lengkap dan selalu update. Sangat berguna untuk konsultasi farmasi sehari-hari.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Lisa Pratiwi',
      role: 'Mahasiswa Farmasi',
      content: 'Interface yang user-friendly dan informasi yang detail. Sangat membantu untuk pembelajaran.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/5327647/pexels-photo-5327647.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-teal-50">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse delay-2000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Floating Icons */}
          <div className={`flex justify-center mb-8 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="relative">
              <div className="flex items-center space-x-6 p-6 bg-white rounded-3xl shadow-2xl border border-gray-100 animate-glow hover-lift">
                <div className="relative">
                  <FlaskConical className="h-16 w-16 text-blue-600 animate-float" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full animate-ping"></div>
                </div>
                <div className="relative">
                  <Microscope className="h-16 w-16 text-teal-600 animate-float" style={{animationDelay: '1s'}} />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-teal-500 rounded-full animate-ping delay-200"></div>
                </div>
                <div className="relative">
                  <Pill className="h-16 w-16 text-green-600 animate-float" style={{animationDelay: '2s'}} />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-ping delay-500"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="gradient-text">
                Katalog Obat
              </span>
              <br />
              <span className="text-gray-800">Terdepan</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
              Platform digital terpercaya dengan <span className="font-semibold text-blue-600">teknologi AI</span> untuk 
              informasi lengkap kandungan kimia, komposisi, dan efek samping obat-obatan.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <Link
                to="/catalog"
                className="group bg-gradient-to-r from-blue-600 to-teal-600 text-white px-10 py-5 rounded-2xl font-semibold hover:shadow-2xl transition-all duration-300 flex items-center space-x-3 hover-lift animate-slide-in-up"
              >
                <Search className="h-6 w-6 group-hover:animate-pulse" />
                <span>Jelajahi Katalog</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/about"
                className="group border-2 border-gray-300 text-gray-700 px-10 py-5 rounded-2xl font-semibold hover:border-blue-500 hover:text-blue-600 transition-all duration-300 flex items-center space-x-3 bg-white/80 backdrop-blur-sm hover-lift animate-slide-in-up"
              >
                <span>Pelajari Lebih Lanjut</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-teal-50 opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Dipercaya Oleh Ribuan Profesional</h2>
            <p className="text-xl text-gray-600">Data real-time yang terus berkembang</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`text-center p-8 rounded-2xl bg-white shadow-lg border border-gray-100 transform transition-all duration-500 hover:scale-105 ${
                  currentStat === index ? 'ring-4 ring-blue-200 shadow-2xl' : ''
                }`}
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${
                  index === 0 ? 'from-blue-100 to-blue-200' :
                  index === 1 ? 'from-green-100 to-green-200' :
                  index === 2 ? 'from-purple-100 to-purple-200' :
                  'from-orange-100 to-orange-200'
                } flex items-center justify-center`}>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Fitur Revolusioner
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Teknologi terdepan untuk pengalaman pencarian obat yang tak tertandingi
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl bg-white border border-gray-200 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="font-bold text-xl text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Apa Kata Mereka?</h2>
            <p className="text-xl text-gray-600">Dipercaya oleh profesional kesehatan di seluruh Indonesia</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black opacity-20"></div>
          <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full opacity-10 animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white rounded-full opacity-5 animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Mulai Perjalanan Anda
          </h2>
          <p className="text-xl mb-10 opacity-90 leading-relaxed">
            Bergabunglah dengan ribuan profesional kesehatan yang telah mempercayai platform kami. 
            Akses informasi obat terlengkap dan terpercaya sekarang juga.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/catalog"
              className="group bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center space-x-3 shadow-2xl transform hover:scale-105"
            >
              <Search className="h-6 w-6 group-hover:animate-pulse" />
              <span>Mulai Eksplorasi</span>
            </Link>
            
            <Link
              to="/login"
              className="group border-2 border-white text-white px-10 py-5 rounded-2xl font-bold hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center space-x-3 transform hover:scale-105"
            >
              <Users className="h-6 w-6" />
              <span>Login Profesional</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};