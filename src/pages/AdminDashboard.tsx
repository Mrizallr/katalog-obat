import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { 
  Package, 
  Tags, 
  Plus, 
  Edit,
  Trash2,
  Eye,
  BarChart3,
  TrendingUp,
  Users,
  Activity,
  Calendar,
  Globe,
  Clock,
  Star
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useDrugs } from '../hooks/useDrugs';
import { useCategories } from '../hooks/useCategories';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { SearchBar } from '../components/ui/SearchBar';
import { Sidebar } from '../components/admin/Sidebar';
import { DrugModal } from '../components/admin/DrugModal';
import { CategoryModal } from '../components/admin/CategoryModal';
import { ChartCard, SimpleBarChart, SimpleLineChart, SimpleDonutChart } from '../components/admin/Charts';
import { supabase } from '../lib/supabase';
import { Drug, Category } from '../types/database';

export const AdminDashboard: React.FC = () => {
  const { user, loading } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [drugModal, setDrugModal] = useState({ isOpen: false, mode: 'create' as 'create' | 'edit', drug: null as Drug | null });
  const [categoryModal, setCategoryModal] = useState({ isOpen: false, mode: 'create' as 'create' | 'edit', category: null as Category | null });
  
  const { drugs, loading: drugsLoading, refetch: refetchDrugs } = useDrugs({ 
    search: searchTerm, 
    category: '', 
    drugClass: '' 
  });
  const { categories, loading: categoriesLoading, refetch: refetchCategories } = useCategories();

  // Redirect if not authenticated
  if (!loading && !user) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // CRUD Functions
  const handleSaveDrug = async (drugData: Partial<Drug>) => {
    try {
      if (drugModal.mode === 'create') {
        const { error } = await supabase.from('drugs').insert([drugData]);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('drugs').update(drugData).eq('id', drugModal.drug?.id);
        if (error) throw error;
      }
      setDrugModal({ isOpen: false, mode: 'create', drug: null });
      refetchDrugs();
    } catch (error) {
      console.error('Error saving drug:', error);
    }
  };

  const handleDeleteDrug = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus obat ini?')) {
      try {
        const { error } = await supabase.from('drugs').delete().eq('id', id);
        if (error) throw error;
        refetchDrugs();
      } catch (error) {
        console.error('Error deleting drug:', error);
      }
    }
  };

  const handleSaveCategory = async (categoryData: Partial<Category>) => {
    try {
      if (categoryModal.mode === 'create') {
        const { error } = await supabase.from('categories').insert([categoryData]);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('categories').update(categoryData).eq('id', categoryModal.category?.id);
        if (error) throw error;
      }
      setCategoryModal({ isOpen: false, mode: 'create', category: null });
      refetchCategories();
    } catch (error) {
      console.error('Error saving category:', error);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus kategori ini?')) {
      try {
        const { error } = await supabase.from('categories').delete().eq('id', id);
        if (error) throw error;
        refetchCategories();
      } catch (error) {
        console.error('Error deleting category:', error);
      }
    }
  };

  // Chart data
  const chartStats = [
    {
      title: 'Total Obat',
      value: drugs.length,
      change: '+12%',
      trend: 'up' as const,
      icon: Package,
      color: 'bg-blue-500'
    },
    {
      title: 'Total Kategori',
      value: categories.length,
      change: '+5%',
      trend: 'up' as const,
      icon: Tags,
      color: 'bg-green-500'
    },
    {
      title: 'Pengguna Aktif',
      value: '2,847',
      change: '+18%',
      trend: 'up' as const,
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      title: 'Views Hari Ini',
      value: '12,459',
      change: '-3%',
      trend: 'down' as const,
      icon: Eye,
      color: 'bg-orange-500'
    },
    {
      title: 'Pencarian',
      value: '8,234',
      change: '+25%',
      trend: 'up' as const,
      icon: Activity,
      color: 'bg-teal-500'
    },
    {
      title: 'Rating Rata-rata',
      value: '4.8',
      change: '+0.2',
      trend: 'up' as const,
      icon: Star,
      color: 'bg-yellow-500'
    }
  ];

  const categoryData = categories.map((cat, index) => ({
    name: cat.name,
    value: Math.floor(Math.random() * 50) + 10,
    color: ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-teal-500', 'bg-pink-500', 'bg-indigo-500', 'bg-red-500'][index % 8]
  }));

  const monthlyData = [
    { month: 'Jan', value: 45 },
    { month: 'Feb', value: 52 },
    { month: 'Mar', value: 48 },
    { month: 'Apr', value: 61 },
    { month: 'May', value: 55 },
    { month: 'Jun', value: 67 },
    { month: 'Jul', value: 73 }
  ];

  const donutData = [
    { name: 'Desktop', value: 65, color: '#3b82f6' },
    { name: 'Mobile', value: 30, color: '#10b981' },
    { name: 'Tablet', value: 5, color: '#f59e0b' }
  ];

  const recentActivities = [
    { action: 'Obat baru ditambahkan', item: 'Paracetamol 500mg', time: '2 menit lalu', icon: Package, color: 'text-blue-600' },
    { action: 'Kategori diperbarui', item: 'Antibiotik', time: '15 menit lalu', icon: Tags, color: 'text-green-600' },
    { action: 'Pengguna baru terdaftar', item: 'dr.sarah@email.com', time: '1 jam lalu', icon: Users, color: 'text-purple-600' },
    { action: 'Obat dilihat', item: 'Amoxicillin', time: '2 jam lalu', icon: Eye, color: 'text-orange-600' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <div className="ml-64 min-h-screen overflow-y-auto">
        <div className="p-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Analytics</h1>
                <p className="text-gray-600">Monitor performa dan aktivitas sistem katalog obat</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 bg-white border border-gray-200 rounded-lg px-3 py-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-700">7 hari terakhir</span>
                </div>
                <div className="flex items-center space-x-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm text-green-700">Sistem Online</span>
                </div>
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {chartStats.map((stat, index) => (
                <ChartCard key={index} {...stat} />
              ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <SimpleLineChart 
                data={monthlyData} 
                title="Tren Penggunaan Bulanan" 
              />
              <SimpleDonutChart 
                data={donutData} 
                title="Akses Berdasarkan Device" 
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <SimpleBarChart 
                  data={categoryData} 
                  title="Obat per Kategori" 
                />
              </div>
              
              {/* Recent Activities */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Aktivitas Terbaru</h3>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0`}>
                        <activity.icon className={`h-4 w-4 ${activity.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                        <p className="text-sm text-gray-600 truncate">{activity.item}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium py-2 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">
                  Lihat Semua Aktivitas
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm">Obat Terpopuler</p>
                    <p className="text-xl font-bold mt-1">Paracetamol</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-blue-200" />
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm">Uptime</p>
                    <p className="text-xl font-bold mt-1">99.9%</p>
                  </div>
                  <Activity className="h-8 w-8 text-green-200" />
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm">Response Time</p>
                    <p className="text-xl font-bold mt-1">120ms</p>
                  </div>
                  <Clock className="h-8 w-8 text-purple-200" />
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm">Global Reach</p>
                    <p className="text-xl font-bold mt-1">25 Negara</p>
                  </div>
                  <Globe className="h-8 w-8 text-orange-200" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Drugs Tab */}
        {activeTab === 'drugs' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Kelola Obat</h1>
                <p className="text-gray-600">Tambah, edit, dan kelola data obat dalam sistem</p>
              </div>
              <button
                onClick={() => setDrugModal({ isOpen: true, mode: 'create', drug: null })}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <Plus className="h-5 w-5" />
                <span>Tambah Obat Baru</span>
              </button>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <SearchBar
                  value={searchTerm}
                  onChange={setSearchTerm}
                  placeholder="Cari obat..."
                  className="max-w-md"
                />
              </div>

              <div className="p-6">
                {drugsLoading ? (
                  <div className="flex justify-center py-8">
                    <LoadingSpinner size="lg" />
                  </div>
                ) : (
                  <>
                    {drugs.length === 0 ? (
                      <div className="text-center py-12">
                        <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          Belum Ada Obat
                        </h3>
                        <p className="text-gray-600 mb-6">
                          Mulai dengan menambahkan obat pertama Anda.
                        </p>
                        <button 
                          onClick={() => setDrugModal({ isOpen: true, mode: 'create', drug: null })}
                          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Tambah Obat Baru
                        </button>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Obat
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Kategori
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Golongan
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Aksi
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {drugs.map((drug) => (
                              <tr key={drug.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <div className="h-10 w-10 flex-shrink-0">
                                      {drug.image_url ? (
                                        <img
                                          className="h-10 w-10 rounded-lg object-cover"
                                          src={drug.image_url}
                                          alt={drug.name}
                                        />
                                      ) : (
                                        <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                          <Package className="h-6 w-6 text-blue-600" />
                                        </div>
                                      )}
                                    </div>
                                    <div className="ml-4">
                                      <div className="text-sm font-medium text-gray-900">
                                        {drug.name}
                                      </div>
                                      <div className="text-sm text-gray-500">
                                        {drug.composition.length > 50
                                          ? `${drug.composition.substring(0, 50)}...`
                                          : drug.composition
                                        }
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                    {drug.category?.name}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                  {drug.drug_class}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                  <div className="flex items-center space-x-2">
                                    <button 
                                      onClick={() => window.open(`/drug/${drug.id}`, '_blank')}
                                      className="text-blue-600 hover:text-blue-900 p-1 rounded" 
                                      title="Lihat Detail"
                                    >
                                      <Eye className="h-4 w-4" />
                                    </button>
                                    <button 
                                      onClick={() => setDrugModal({ isOpen: true, mode: 'edit', drug })}
                                      className="text-yellow-600 hover:text-yellow-900 p-1 rounded" 
                                      title="Edit"
                                    >
                                      <Edit className="h-4 w-4" />
                                    </button>
                                    <button 
                                      onClick={() => handleDeleteDrug(drug.id)}
                                      className="text-red-600 hover:text-red-900 p-1 rounded" 
                                      title="Hapus"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Categories Tab */}
        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Kelola Kategori</h1>
                <p className="text-gray-600">Organisir obat berdasarkan kategori untuk memudahkan pencarian</p>
              </div>
              <button
                onClick={() => setCategoryModal({ isOpen: true, mode: 'create', category: null })}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <Plus className="h-5 w-5" />
                <span>Tambah Kategori Baru</span>
              </button>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-6">
                {categoriesLoading ? (
                  <div className="flex justify-center py-8">
                    <LoadingSpinner size="lg" />
                  </div>
                ) : (
                  <>
                    {categories.length === 0 ? (
                      <div className="text-center py-12">
                        <Tags className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          Belum Ada Kategori
                        </h3>
                        <p className="text-gray-600 mb-6">
                          Mulai dengan menambahkan kategori pertama.
                        </p>
                        <button 
                          onClick={() => setCategoryModal({ isOpen: true, mode: 'create', category: null })}
                          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Tambah Kategori Baru
                        </button>
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {categories.map((category) => (
                          <div
                            key={category.id}
                            className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-gray-900">
                                {category.name}
                              </h3>
                              <div className="flex items-center space-x-1">
                                <button 
                                  onClick={() => setCategoryModal({ isOpen: true, mode: 'edit', category })}
                                  className="text-blue-600 hover:text-blue-900 p-1 rounded" 
                                  title="Edit"
                                >
                                  <Edit className="h-4 w-4" />
                                </button>
                                <button 
                                  onClick={() => handleDeleteCategory(category.id)}
                                  className="text-red-600 hover:text-red-900 p-1 rounded" 
                                  title="Hapus"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              {category.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}
        
        {/* Modals */}
        <DrugModal
          isOpen={drugModal.isOpen}
          onClose={() => setDrugModal({ isOpen: false, mode: 'create', drug: null })}
          onSave={handleSaveDrug}
          drug={drugModal.drug}
          mode={drugModal.mode}
        />
        
        <CategoryModal
          isOpen={categoryModal.isOpen}
          onClose={() => setCategoryModal({ isOpen: false, mode: 'create', category: null })}
          onSave={handleSaveCategory}
          category={categoryModal.category}
          mode={categoryModal.mode}
        />
        </div>
      </div>
    </div>
  );
};