import React, { useState, useMemo, useCallback, useReducer, useEffect } from 'react';
import useFetchPhotos from '../hooks/useFetchPhotos';
import { favouriteReducer, initialState } from '../reducers/favouriteReducer';
import PhotoCard from './PhotoCard';
import SearchBar from './SearchBar';

const Gallery = () => {
  const { photos, loading, error } = useFetchPhotos('https://picsum.photos/v2/list?limit=30');
  const [searchTerm, setSearchTerm] = useState('');
  const [favourites, dispatch] = useReducer(favouriteReducer, initialState, () => {
    const localData = localStorage.getItem('favourites');
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem('favourites', JSON.stringify(favourites));
  }, [favourites]);

  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const toggleFavourite = useCallback((photo, isFavourite) => {
    if (isFavourite) {
      dispatch({ type: 'REMOVE_FAVOURITE', payload: photo });
    } else {
      dispatch({ type: 'ADD_FAVOURITE', payload: photo });
    }
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [photos, searchTerm]);

  const favouriteIds = useMemo(() => {
    return new Set(favourites.map(f => f.id));
  }, [favourites]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-slate-200 rounded-full"></div>
          <div className="w-16 h-16 border-4 border-indigo-500 rounded-full animate-spin absolute top-0 left-0 border-t-transparent"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="bg-red-50 text-red-600 px-6 py-4 rounded-lg shadow-sm border border-red-100">
          <p className="text-lg font-medium">Error loading photos</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl mb-4">
          Photo Gallery
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          Discover and save beautiful photography from talented creators around the world.
        </p>
      </div>
      
      <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />

      {filteredPhotos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredPhotos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              isFavourite={favouriteIds.has(photo.id)}
              onToggleFavourite={toggleFavourite}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-100">
          <svg className="mx-auto h-12 w-12 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="text-lg font-medium text-slate-900 mb-1">No photos found</h3>
        </div>
      )}
    </div>
  );
};

export default Gallery;
