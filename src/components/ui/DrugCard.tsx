import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, ArrowRight } from 'lucide-react';
import { Drug } from '../../types/database';

interface DrugCardProps {
  drug: Drug;
}

export const DrugCard: React.FC<DrugCardProps> = ({ drug }) => {
  const createSlug = (name: string) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            {drug.image_url ? (
              <img
                src={drug.image_url}
                alt={drug.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
            ) : (
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Pill className="h-6 w-6 text-blue-600" />
              </div>
            )}
            <div>
              <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                {drug.name}
              </h3>
              <span className="text-sm text-blue-600 font-medium">
                {drug.category?.name}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-600 font-medium mb-1">Golongan:</p>
            <p className="text-sm text-gray-800">{drug.drug_class}</p>
          </div>
          
          <div>
            <p className="text-sm text-gray-600 font-medium mb-1">Komposisi:</p>
            <p className="text-sm text-gray-800 line-clamp-2">
              {drug.composition.length > 80 
                ? `${drug.composition.substring(0, 80)}...` 
                : drug.composition
              }
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-600 font-medium mb-1">Dosis:</p>
            <p className="text-sm text-gray-800 line-clamp-1">{drug.dosage}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <Link
            to={`/drug/${drug.id}/${createSlug(drug.name)}`}
            className="flex items-center justify-between w-full text-blue-600 hover:text-blue-700 font-medium transition-colors group"
          >
            <span>Lihat Detail</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};