import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Pill,
  AlertTriangle,
  Info,
  Zap,
  Shield,
} from "lucide-react";
import { useDrug } from "../hooks/useDrugs";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";

export const DrugDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { drug, loading, error } = useDrug(id!);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !drug) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Obat Tidak Ditemukan
          </h1>
          <p className="text-gray-600 mb-6">
            {error || "Obat yang Anda cari tidak tersedia."}
          </p>
          <Link
            to="/catalog"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Kembali ke Katalog
          </Link>
        </div>
      </div>
    );
  }

  const sections = [
    {
      icon: Info,
      title: "Deskripsi",
      content: drug.description,
      color: "blue",
    },
    {
      icon: Zap,
      title: "Dosis",
      content: drug.dosage,
      color: "teal",
    },
    {
      icon: AlertTriangle,
      title: "Efek Samping",
      content: drug.side_effects,
      color: "orange",
    },
    {
      icon: Shield,
      title: "Peringatan",
      content: drug.warnings,
      color: "red",
    },
  ];

  const colorClasses = {
    blue: "border-blue-200 bg-blue-50 text-blue-800",
    teal: "border-teal-200 bg-teal-50 text-teal-800",
    orange: "border-orange-200 bg-orange-50 text-orange-800",
    red: "border-red-200 bg-red-50 text-red-800",
  };

  const iconClasses = {
    blue: "text-blue-600",
    teal: "text-teal-600",
    orange: "text-orange-600",
    red: "text-red-600",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            to="/catalog"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium mb-4 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Kembali ke Katalog
          </Link>

          <div className="flex flex-col md:flex-row md:items-start gap-8">
            {/* Drug Image */}
            <div className="flex-shrink-0">
              {drug.image_url ? (
                <img
                  src={drug.image_url}
                  alt={drug.name}
                  className="w-32 h-32 md:w-48 md:h-48 rounded-2xl object-cover shadow-lg"
                />
              ) : (
                <div className="w-32 h-32 md:w-48 md:h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center shadow-lg">
                  <Pill className="h-16 w-16 md:h-24 md:w-24 text-blue-600" />
                </div>
              )}
            </div>

            {/* Drug Info */}
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {drug.name}
              </h1>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <h3 className="font-semibold text-blue-800 mb-1">Kategori</h3>
                  <p className="text-blue-700">{drug.category?.name}</p>
                </div>

                <div className="bg-teal-50 p-4 rounded-xl border border-teal-100">
                  <h3 className="font-semibold text-teal-800 mb-1">Golongan</h3>
                  <p className="text-teal-700">{drug.drug_class}</p>
                </div>

                <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                  <h3 className="font-semibold text-green-800 mb-1">Status</h3>
                  <p className="text-green-700">Tersedia</p>
                </div>
              </div>

              {/* Composition */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Pill className="h-5 w-5 mr-2 text-gray-600" />
                  Komposisi
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {drug.composition}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {sections.map((section, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow`}
            >
              <div className="flex items-center mb-4">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                    colorClasses[section.color as keyof typeof colorClasses]
                  }`}
                >
                  <section.icon
                    className={`h-6 w-6 ${
                      iconClasses[section.color as keyof typeof iconClasses]
                    }`}
                  />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {section.title}
                </h2>
              </div>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {section.content}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-start">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-800 mb-2">
                Penting untuk Diperhatikan
              </h3>
              <p className="text-yellow-700 leading-relaxed">
                Informasi ini hanya untuk referensi dan edukasi. Selalu
                konsultasikan dengan dokter atau apoteker sebelum menggunakan
                obat. Penggunaan obat harus sesuai dengan resep dan petunjuk
                tenaga medis yang berkompeten.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
