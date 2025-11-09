// import React, { useEffect, useRef, useState } from 'react';
// import { useProductsStore } from '@/store/productsStore';

// export const SearchBar = () => {
//   const { searchQuery, setSearchQuery } = useProductsStore();
//   const [isOpen, setIsOpen] = useState(false);
//   const searchRef = useRef<HTMLDivElement>(null);
//   const inputRef = useRef<HTMLInputElement>(null);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setSearchQuery(e.target.value);
//   };

//   const handleSearchClick = () => {
//     setIsOpen(true);
//   };

//   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === 'Escape') {
//       setIsOpen(false);
//     }
//   };

//   return (
//     <div className="relative" ref={searchRef}>
//       {/* Кнопка поиска */}
//       <button
//         onClick={handleSearchClick}
//         className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors mt-6 ml-6 p-2"
//       >
//         <img src='/img/search.svg' alt="Search" className="w-6 h-6" />
//       </button>

//       {/* Поле поиска */}
//       {isOpen && (
//         <div className="absolute top-16 left-6 bg-white rounded-lg shadow-lg p-4 min-w-80 z-50" onClick={(e) => e.stopPropagation()}>
//           <input
//             type="text"
//             placeholder="Поиск товаров..."
//             value={searchQuery}
//             onChange={handleSearch}
//             onKeyDown={handleKeyDown}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             autoFocus
//           />
//           <div className="mt-2 text-sm text-gray-500">
//             {searchQuery && "Ищет по названию, описанию и категории"}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };


import React, { useEffect, useRef, useState } from 'react';
import { useProductsStore } from '@/store/productsStore';

export const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useProductsStore();
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchClick = () => {
    if (isOpen) {
      // Если инпут уже открыт - закрываем его
      setIsOpen(false);
    } else {
      // Если инпут закрыт - открываем его
      setIsOpen(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative" ref={searchRef}>
      {/* Кнопка поиска */}
      <button
        onClick={handleSearchClick}
        className={`flex items-center gap-2 transition-colors mt-6 ml-6 p-2 rounded-full ${
          isOpen 
            ? 'bg-opacity-20' 
            : 'text-white hover:text-gray-300'
        }`}
      >
        <img src='/img/search.svg' alt="Search" className="w-6 h-6" />
      </button>

      {/* Поле поиска */}
      {isOpen && (
        <div className="absolute top-16 left-6 bg-white rounded-lg shadow-lg p-4 min-w-80 z-50" onClick={(e) => e.stopPropagation()}>
          <input
            type="text"
            placeholder="Поиск товаров..."
            value={searchQuery}
            onChange={handleSearch}
            onKeyDown={handleKeyDown}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          <div className="mt-2 text-sm text-gray-500">
            {searchQuery && "Ищет по названию, описанию и категории"}
          </div>
        </div>
      )}
    </div>
  );
};