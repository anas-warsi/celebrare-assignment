import React from 'react';

const PhotoCard = React.memo(({ photo, isFavourite, onToggleFavourite }) => {
  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.15)] flex flex-col">
      <div className="relative w-full pb-[65%] bg-slate-100">
        <img
          src={`https://picsum.photos/id/${photo.id}/400/300`}
          alt={`By ${photo.author}`}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-5 flex justify-between items-center bg-white border-t border-slate-50">
        <p className="text-slate-800 font-semibold truncate mr-3 text-lg">{photo.author}</p>
        <button
          onClick={() => onToggleFavourite(photo, isFavourite)}
          className={`p-2.5 rounded-full transition-all duration-300 active:scale-95 ${
            isFavourite 
              ? 'text-rose-500 bg-rose-50 hover:bg-rose-100' 
              : 'text-slate-400 bg-slate-50 hover:bg-slate-100'
          }`}
          aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-6 w-6 transition-transform duration-300 ${isFavourite ? 'scale-110 fill-current' : 'scale-100 fill-current'}`}
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>
    </div>
  );
});

PhotoCard.displayName = 'PhotoCard';

export default PhotoCard;
