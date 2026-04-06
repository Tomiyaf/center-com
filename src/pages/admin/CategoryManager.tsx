import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Category } from '../../types';
import { 
  getCategories, 
  saveCategory, 
  updateCategory, 
  deleteCategory, 
  addSubcategory, 
  removeSubcategory 
} from '../../lib/storage';
import { Plus, Trash2, Edit2, X, Check } from 'lucide-react';

export default function CategoryManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [editCategoryName, setEditCategoryName] = useState('');
  
  const [newSubcategoryName, setNewSubcategoryName] = useState('');
  const [activeSubcategoryInput, setActiveSubcategoryInput] = useState<string | null>(null);

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  const refreshCategories = () => {
    setCategories(getCategories());
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      saveCategory(newCategoryName.trim());
      setNewCategoryName('');
      refreshCategories();
    }
  };

  const handleDeleteCategory = (id: string) => {
    if (window.confirm('Hapus kategori ini? Produk dengan kategori ini mungkin tidak akan tampil dengan benar.')) {
      deleteCategory(id);
      refreshCategories();
    }
  };

  const startEditCategory = (category: Category) => {
    setEditingCategory(category.id);
    setEditCategoryName(category.name);
  };

  const saveEditCategory = (id: string) => {
    if (editCategoryName.trim()) {
      updateCategory(id, editCategoryName.trim());
      setEditingCategory(null);
      refreshCategories();
    }
  };

  const handleAddSubcategory = (categoryId: string) => {
    if (newSubcategoryName.trim()) {
      addSubcategory(categoryId, newSubcategoryName.trim());
      setNewSubcategoryName('');
      setActiveSubcategoryInput(null);
      refreshCategories();
    }
  };

  const handleDeleteSubcategory = (categoryId: string, subName: string) => {
    if (window.confirm(`Hapus subkategori "${subName}"?`)) {
      removeSubcategory(categoryId, subName);
      refreshCategories();
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manajemen Kategori</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Category Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Tambah Kategori</h2>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Kategori</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Contoh: Laptop"
                />
              </div>
              <button
                type="submit"
                className="w-full flex justify-center items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={20} />
                Tambah
              </button>
            </form>
          </div>
        </div>

        {/* Categories List */}
        <div className="lg:col-span-2 space-y-4">
          {categories.map(category => (
            <div key={category.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Category Header */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                {editingCategory === category.id ? (
                  <div className="flex items-center gap-2 flex-1 mr-4">
                    <input
                      type="text"
                      className="flex-1 px-3 py-1 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                      value={editCategoryName}
                      onChange={(e) => setEditCategoryName(e.target.value)}
                      autoFocus
                    />
                    <button onClick={() => saveEditCategory(category.id)} className="p-1 text-green-600 hover:bg-green-50 rounded">
                      <Check size={20} />
                    </button>
                    <button onClick={() => setEditingCategory(null)} className="p-1 text-gray-500 hover:bg-gray-100 rounded">
                      <X size={20} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <h3 className="text-lg font-bold text-gray-900">{category.name}</h3>
                    <div className="flex gap-1">
                      <button onClick={() => startEditCategory(category)} className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDeleteCategory(category.id)} className="p-1 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                )}
                
                <button
                  onClick={() => setActiveSubcategoryInput(category.id)}
                  className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                  <Plus size={16} /> Subkategori
                </button>
              </div>

              {/* Subcategories List */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  {category.subcategories.map(sub => (
                    <span key={sub} className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-700 border border-blue-100">
                      {sub}
                      <button
                        onClick={() => handleDeleteSubcategory(category.id, sub)}
                        className="ml-1 text-blue-400 hover:text-red-600 focus:outline-none"
                      >
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                  {category.subcategories.length === 0 && (
                    <span className="text-sm text-gray-500 italic">Belum ada subkategori</span>
                  )}
                </div>

                {/* Add Subcategory Input */}
                {activeSubcategoryInput === category.id && (
                  <div className="mt-4 flex items-center gap-2">
                    <input
                      type="text"
                      className="flex-1 max-w-xs px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Nama subkategori baru..."
                      value={newSubcategoryName}
                      onChange={(e) => setNewSubcategoryName(e.target.value)}
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddSubcategory(category.id);
                        if (e.key === 'Escape') {
                          setActiveSubcategoryInput(null);
                          setNewSubcategoryName('');
                        }
                      }}
                    />
                    <button
                      onClick={() => handleAddSubcategory(category.id)}
                      className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={() => {
                        setActiveSubcategoryInput(null);
                        setNewSubcategoryName('');
                      }}
                      className="px-3 py-1.5 text-gray-600 text-sm hover:bg-gray-100 rounded-md"
                    >
                      Batal
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
