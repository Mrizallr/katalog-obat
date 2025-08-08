import React from 'react';
import { Filter } from 'lucide-react';
import { useCategories } from '../../hooks/useCategories';

interface FilterSectionProps {
  selectedCategory: string;
  selectedDrugClass: string;
  onCategoryChange: (category: string) => void;
  onDrugClassChange: (drugClass: string) => void;
}

export const FilterSection: React.FC<FilterSectionProps> = ({
  selectedCategory,
  selectedDrugClass,
  onCategoryChange,
  onDrugClassChange,
}) => {
  const { categories } = useCategories();

  const drugClasses = [
    'Antibiotik',
    'Analgesik',
    'Antihistamin',
    'Antacida',
    'Antihipertensi',
    'Antiinflamasi',
    'Bronkodilator',
    'Diuretik'
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center space-x-2 mb-4">
        <Filter className="h-5 w-5 text-gray-600" />
        <h3 className="font-semibold text-gray-900">Filter</h3>
      </div>

      <div className="space-y-6">
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kategori
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="">Semua Kategori</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Drug Class Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Golongan Obat
          </label>
          <select
            value={selectedDrugClass}
            onChange={(e) => onDrugClassChange(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="">Semua Golongan</option>
            {drugClasses.map((drugClass) => (
              <option key={drugClass} value={drugClass}>
                {drugClass}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Filters */}
        {(selectedCategory || selectedDrugClass) && (
          <button
            onClick={() => {
              onCategoryChange('');
              onDrugClassChange('');
            }}
            className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium py-2 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Hapus Filter
          </button>
        )}
      </div>
    </div>
  );
};