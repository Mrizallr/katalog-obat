import React, { useState, useEffect } from 'react';
import { SearchBar } from '../components/ui/SearchBar';
import { FilterSection } from '../components/ui/FilterSection';
import { DrugCard } from '../components/ui/DrugCard';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { useDrugs } from '../hooks/useDrugs';
import { SearchFilters } from '../types/database';
import { Package, AlertCircle } from 'lucide-react';

export const CatalogPage: React.FC = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    search: '',
    category: '',
    drugClass: ''
  });

  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 500);

    return () => clearTimeout(timer);
  }, [filters.search]);

  const { drugs, loading, error } = useDrugs({
    search: debouncedSearch,
    category: filters.category,
    drugClass: filters.drugClass
  });

  const handleSearchChange = (search: string) => {
    setFilters(prev => ({ ...prev, search }));
  };

  const handleCategoryChange = (category: string) => {
    setFilters(prev => ({ ...prev, category }));
  };

  const handleDrugClassChange = (drugClass: string) => {
    setFilters(prev => ({ ...prev, drugClass }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Package className="h-16 w-16" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Katalog Obat Kimia
            </h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Temukan informasi lengkap tentang obat-obatan kimia, komposisi, 
              dosis, dan efek sampingnya di sini.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <SearchBar
              value={filters.search}
              onChange={handleSearchChange}
              placeholder="Cari nama obat, komposisi, atau golongan..."
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <FilterSection
                  selectedCategory={filters.category}
                  selectedDrugClass={filters.drugClass}
                  onCategoryChange={handleCategoryChange}
                  onDrugClassChange={handleDrugClassChange}
                />
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Hasil Pencarian
                  </h2>
                  {!loading && (
                    <p className="text-gray-600 mt-1">
                      Ditemukan {drugs.length} obat
                      {filters.search && (
                        <span> untuk "{filters.search}"</span>
                      )}
                    </p>
                  )}
                </div>
              </div>

              {/* Loading State */}
              {loading && (
                <div className="flex justify-center items-center py-20">
                  <LoadingSpinner size="lg" />
                </div>
              )}

              {/* Error State */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                  <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-red-800 mb-2">
                    Terjadi Kesalahan
                  </h3>
                  <p className="text-red-600">{error}</p>
                </div>
              )}

              {/* No Results */}
              {!loading && !error && drugs.length === 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                  <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Tidak Ada Obat Ditemukan
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Coba ubah kata kunci pencarian atau filter yang digunakan.
                  </p>
                  <button
                    onClick={() => setFilters({ search: '', category: '', drugClass: '' })}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Hapus Semua Filter
                  </button>
                </div>
              )}

              {/* Results Grid */}
              {!loading && !error && drugs.length > 0 && (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {drugs.map((drug) => (
                    <DrugCard key={drug.id} drug={drug} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};