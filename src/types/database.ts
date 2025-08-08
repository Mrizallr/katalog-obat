export interface Drug {
  id: string;
  name: string;
  composition: string;
  description: string;
  category_id: string;
  drug_class: string;
  dosage: string;
  side_effects: string;
  warnings: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  id: string;
  email: string;
  role: 'admin' | 'viewer';
  created_at: string;
}

export interface SearchFilters {
  search: string;
  category: string;
  drugClass: string;
}