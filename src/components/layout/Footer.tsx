import React from 'react';
import { Pill, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Pill className="h-8 w-8 text-blue-400" />
              <span className="font-bold text-xl">DrugCatalog</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Platform katalog obat kimia terpercaya yang menyediakan informasi lengkap 
              tentang komposisi, dosis, dan efek samping obat.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-white transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="/catalog" className="text-gray-300 hover:text-white transition-colors">
                  Katalog Obat
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-300 hover:text-white transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="/login" className="text-gray-300 hover:text-white transition-colors">
                  Admin Login
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Kategori Obat</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-300">Antibiotik</span>
              </li>
              <li>
                <span className="text-gray-300">Analgesik</span>
              </li>
              <li>
                <span className="text-gray-300">Antihistamin</span>
              </li>
              <li>
                <span className="text-gray-300">Antacida</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Kontak</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300 text-sm">info@drugcatalog.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300 text-sm">+62 21 1234 5678</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-blue-400 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  Jakarta, Indonesia
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 DrugCatalog. Semua hak cipta dilindungi. 
            Informasi obat hanya untuk referensi, konsultasikan dengan dokter.
          </p>
        </div>
      </div>
    </footer>
  );
};