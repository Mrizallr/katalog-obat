import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Drug, SearchFilters } from '../types/database';

export const useDrugs = (filters?: SearchFilters) => {
  const [drugs, setDrugs] = useState<Drug[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDrugs();
  }, [filters?.search, filters?.category, filters?.drugClass]);

  const fetchDrugs = async () => {
    try {
      setLoading(true);
      let query = supabase
        .from('drugs')
        .select(`
          *,
          category:categories(*)
        `);

      if (filters?.search && filters.search.trim()) {
        query = query.ilike('name', `%${filters.search}%`);
      }

      if (filters?.category && filters.category.trim()) {
        query = query.eq('category_id', filters.category);
      }

      if (filters?.drugClass && filters.drugClass.trim()) {
        query = query.eq('drug_class', filters.drugClass);
      }

      const { data, error } = await query.order('name');
      
      if (error) throw error;
      setDrugs(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return { drugs, loading, error, refetch: fetchDrugs };
};

export const useDrug = (id: string) => {
  const [drug, setDrug] = useState<Drug | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchDrug();
    }
  }, [id]);

  const fetchDrug = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('drugs')
        .select(`
          *,
          category:categories(*)
        `)
        .eq('id', id)
        .single();

      if (error) throw error;
      setDrug(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Drug not found');
    } finally {
      setLoading(false);
    }
  };

  return { drug, loading, error };
};