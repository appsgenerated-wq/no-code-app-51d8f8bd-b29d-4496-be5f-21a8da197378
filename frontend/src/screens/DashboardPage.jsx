import React, { useEffect, useState } from 'react';
import config from '../constants.js';
import { UserCircleIcon, ArrowRightOnRectangleIcon, PlusIcon, TrashIcon, PencilIcon } from '@heroicons/react/24/outline';

const DonkeyForm = ({ onSubmit, initialData = { name: '', age: '', bio: '', favoriteFood: 'Carrots' }, onCancel, submitText = 'Create' }) => {
  const [formData, setFormData] = useState(initialData);
  const [photoFile, setPhotoFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setPhotoFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSubmit = { ...formData, age: parseInt(formData.age, 10) };
    if (photoFile) {
      dataToSubmit.photo = photoFile;
    }
    onSubmit(dataToSubmit);
    setFormData({ name: '', age: '', bio: '', favoriteFood: 'Carrots' });
    setPhotoFile(null);
    if (onCancel) onCancel(); // Close form after submit
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">{submitText} a Donkey</h2>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
        <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
      </div>
      <div>
        <label htmlFor="age" className="block text-sm font-medium text-gray-700">Age</label>
        <input id="age" name="age" type="number" value={formData.age} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
      </div>
      <div>
        <label htmlFor="bio" className="block text-sm font-medium text-gray-700">Bio</label>
        <textarea id="bio" name="bio" value={formData.bio} onChange={handleChange} rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
      </div>
      <div>
        <label htmlFor="favoriteFood" className="block text-sm font-medium text-gray-700">Favorite Food</label>
        <select id="favoriteFood" name="favoriteFood" value={formData.favoriteFood} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
          <option>Carrots</option>
          <option>Apples</option>
          <option>Hay</option>
          <option>Oats</option>
        </select>
      </div>
       <div>
        <label htmlFor="photo" className="block text-sm font-medium text-gray-700">Photo</label>
        <input id="photo" name="photo" type="file" onChange={handleFileChange} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"/>
      </div>
      <div className="flex justify-end space-x-2 pt-2">
        {onCancel && <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">Cancel</button>}
        <button type="submit" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          {submitText}
        </button>
      </div>
    </form>
  )
}


const DashboardPage = ({ user, donkeys, onLogout, onLoadDonkeys, onCreateDonkey, onUpdateDonkey, onDeleteDonkey }) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingDonkey, setEditingDonkey] = useState(null);

  useEffect(() => {
    onLoadDonkeys();
  }, []);

  const handleUpdateSubmit = (updatedData) => {
    onUpdateDonkey(editingDonkey.id, updatedData);
    setEditingDonkey(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">DonkeyHub Dashboard</h1>
            <p className="text-sm text-gray-500 flex items-center mt-1">
              <UserCircleIcon className="h-5 w-5 mr-1.5 text-gray-400" />
              Welcome, {user?.name || user?.email}!
            </p>
          </div>
          <div className="flex items-center space-x-4">
             <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-600 hover:text-indigo-600">Admin Panel</a>
            <button onClick={onLogout} className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none">
              <ArrowRightOnRectangleIcon className="h-5 w-5 mr-1.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
         {editingDonkey ? (
          <div className="mb-8">
            <DonkeyForm 
              onSubmit={handleUpdateSubmit} 
              initialData={editingDonkey} 
              onCancel={() => setEditingDonkey(null)} 
              submitText='Update' 
            />
          </div>
        ) : showCreateForm ? (
          <div className="mb-8">
            <DonkeyForm onSubmit={onCreateDonkey} onCancel={() => setShowCreateForm(false)} />
          </div>
        ) : (
          <div className="text-right mb-8">
            <button onClick={() => setShowCreateForm(true)} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Add New Donkey
            </button>
          </div>
        )}

        <div className="bg-white overflow-hidden shadow-sm rounded-lg">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800">Your Donkeys</h2>
          </div>
          {donkeys.length === 0 ? (
            <p className="text-center text-gray-500 py-10">No donkeys found. Add your first one!</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
              {donkeys.map(donkey => (
                <div key={donkey.id} className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden group transition-shadow duration-300 hover:shadow-lg">
                  <img src={donkey.photo?.thumbnail.url || 'https://placehold.co/400x300?text=No+Photo'} alt={donkey.name} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-semibold text-gray-900">{donkey.name}</h3>
                      {user?.id === donkey.owner?.id && (
                         <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => setEditingDonkey(donkey)} className="text-gray-400 hover:text-indigo-600"><PencilIcon className="h-5 w-5" /></button>
                            <button onClick={() => onDeleteDonkey(donkey.id)} className="text-gray-400 hover:text-red-600"><TrashIcon className="h-5 w-5" /></button>
                         </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">Age: {donkey.age}</p>
                    <p className="text-sm text-gray-600 capitalize">Loves: {donkey.favoriteFood}</p>
                    <p className="text-sm text-gray-500 mt-2 italic line-clamp-2">{donkey.bio}</p>
                    <p className="text-xs text-gray-400 mt-4">Owner: {donkey.owner?.name || 'Unknown'}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
