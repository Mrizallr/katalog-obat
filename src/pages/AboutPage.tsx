import React from 'react';
import { 
  Shield, 
  Users, 
  Award, 
  BookOpen, 
  Heart, 
  Target,
  CheckCircle
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Shield,
      title: 'Keamanan',
      description: 'Informasi yang akurat dan terpercaya untuk keamanan penggunaan obat.'
    },
    {
      icon: BookOpen,
      title: 'Edukasi',
      description: 'Meningkatkan literasi kesehatan masyarakat tentang obat-obatan.'
    },
    {
      icon: Heart,
      title: 'Kepedulian',
      description: 'Berkomitmen membantu masyarakat membuat keputusan kesehatan yang tepat.'
    },
    {
      icon: Target,
      title: 'Akurasi',
      description: 'Data yang selalu diperbarui sesuai standar medis internasional.'
    }
  ];

  const features = [
    'Katalog obat yang komprehensif dan mudah dicari',
    'Informasi komposisi kimia yang detail',
    'Panduan dosis yang akurat untuk berbagai kondisi',
    'Peringatan dan efek samping yang lengkap',
    'Interface yang user-friendly dan responsif',
    'Akses gratis untuk semua pengguna'
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      description: 'Dokter dengan 15+ tahun pengalaman dalam farmakologi klinis.',
      image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Prof. Michael Chen',
      role: 'Head of Research',
      description: 'Profesor farmasi dengan spesialisasi dalam kimia obat.',
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Lisa Wang',
      role: 'Quality Assurance',
      description: 'Spesialis dalam standarisasi dan validasi data medis.',
      image: 'https://images.pexels.com/photos/5327647/pexels-photo-5327647.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Tentang DrugCatalog
            </h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
              Platform terpercaya yang menyediakan informasi lengkap dan akurat 
              tentang obat-obatan kimia untuk mendukung keputusan kesehatan yang tepat.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Misi Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Menyediakan akses mudah dan gratis terhadap informasi obat yang akurat, 
              lengkap, dan terpercaya untuk mendukung penggunaan obat yang rasional 
              dan meningkatkan kesehatan masyarakat.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/3873146/pexels-photo-3873146.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Medical Research"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">
                Mengapa DrugCatalog?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Dalam era digital ini, akses terhadap informasi kesehatan yang akurat 
                menjadi semakin penting. DrugCatalog hadir sebagai solusi untuk 
                menjembatani kesenjangan informasi antara tenaga kesehatan dan masyarakat.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Platform kami dikembangkan dengan dukungan para ahli farmasi dan 
                dokter berpengalaman, memastikan setiap informasi yang disajikan 
                memenuhi standar medis internasional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Nilai-Nilai Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Prinsip-prinsip yang mendasari setiap layanan dan informasi yang kami berikan.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-xl text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Fitur Unggulan
              </h2>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700 leading-relaxed">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-8 rounded-2xl">
              <div className="text-center">
                <Award className="h-16 w-16 text-blue-600 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Standar Internasional
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Semua data dalam platform kami mengikuti standar WHO, FDA, 
                  dan BPOM Indonesia untuk memastikan kualitas dan keakuratan informasi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Tim Ahli Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dipimpin oleh para profesional berpengalaman di bidang farmasi dan kedokteran.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-semibold text-xl text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Bergabunglah dengan Misi Kami
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Bersama-sama menciptakan masyarakat yang lebih sehat melalui 
            informasi obat yang akurat dan terpercaya.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/catalog"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
            >
              Jelajahi Katalog
            </a>
            <a
              href="mailto:info@drugcatalog.com"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};