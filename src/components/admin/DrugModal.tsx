import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { Drug, Category } from '../../types/database';
import { useCategories } from '../../hooks/useCategories';

interface DrugModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (drug: Partial<Drug>) => void;
  drug?: Drug | null;
  mode: 'create' | 'edit';
}

export const DrugModal: React.FC<DrugModalProps> = ({
  isOpen,
  onClose,
  onSave,
  drug,
  mode
}) => {
  const { categories } = useCategories();
  const [formData, setFormData] = useState({
    name: '',
    composition: '',
    description: '',
    category_id: '',
    drug_class: '',
    dosage: '',
    side_effects: '',
    warnings: '',
    image_url: ''
  });

  useEffect(() => {
    if (drug && mode === 'edit') {
      setFormData({
        name: drug.name || '',
        composition: drug.composition || '',
        description: drug.description || '',
        category_id: drug.category_id || '',
        drug_class: drug.drug_class || '',
        dosage: drug.dosage || '',
        side_effects: drug.side_effects || '',
        warnings: drug.warnings || '',
        image_url: drug.image_url || ''
      });
    } else {
      setFormData({
        name: '',
        composition: '',
        description: '',
        category_id: '',
        drug_class: '',
        dosage: '',
        side_effects: '',
        warnings: '',
        image_url: ''
      });
    }
  }, [drug, mode, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            {mode === 'create' ? 'Tambah Obat Baru' : 'Edit Obat'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Obat *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kategori *
              </label>
              <select
                required
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Pilih Kategori</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Komposisi *
            </label>
            <input
              type="text"
              required
              value={formData.composition}
              onChange={(e) => setFormData({ ...formData, composition: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Golongan Obat *
            </label>
            <input
              type="text"
              required
              value={formData.drug_class}
              onChange={(e) => setFormData({ ...formData, drug_class: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL Gambar
            </label>
            <input
              type="url"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Deskripsi *
            </label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dosis *
            </label>
            <textarea
              required
              rows={3}
              value={formData.dosage}
              onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Efek Samping *
            </label>
            <textarea
              required
              rows={3}
              value={formData.side_effects}
              onChange={(e) => setFormData({ ...formData, side_effects: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Peringatan *
            </label>
            <textarea
              required
              rows={3}
              value={formData.warnings}
              onChange={(e) => setFormData({ ...formData, warnings: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <Save className="h-4 w-4" />
              <span>{mode === 'create' ? 'Simpan' : 'Update'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};