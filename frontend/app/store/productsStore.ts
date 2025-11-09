import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  image: string;
  liked?: boolean;
  rating?: {
    rate: number;
    count: number;
  };
  isLocal?: boolean;
}

export type PriceSort = 'none' | 'price_asc' | 'price_desc';

interface Store {
  products: Product[];
  favoritesOnly: boolean;
  setProducts: (list: Product[]) => void;
  priceSort: PriceSort;
  searchQuery: string;
  toggleLike: (id: number) => void;
  removeProduct: (id: number) => void;
  toggleFavoritesFilter: () => void;
  addProduct: (product: Omit<Product, 'id' | 'isLocal'>) => void;
  updateProduct: (id: number, updates: Partial<Product>) => void;
  canEditProduct: (id: number) => boolean;
  setSearchQuery: (query: string) => void;
  getFilteredProducts: () => Product[];
  setPriceSort: (sort: PriceSort) => void;
}

export const useProductsStore = create<Store>()(
  persist(
    (set, get) => ({
      products: [],
      favoritesOnly: false,
      searchQuery: "",
      priceSort: 'none',
      setProducts: (newProducts) => { 
        const state = get();
        // Сохраняем состояние лайков при обновлении продуктов
        const updatedProducts = newProducts.map(newProduct => {
          const existingProduct = state.products.find(p => p.id === newProduct.id);
          // Если товар уже есть в store, сохраняем его состояние liked
          return existingProduct 
            ? { ...newProduct, liked: existingProduct.liked }
            : { ...newProduct, liked: false };
        });
        
        console.log('Setting products with preserved likes:', updatedProducts);
        set({ products: updatedProducts });
      },

      setSearchQuery: (query) => set({ searchQuery: query }),

      setPriceSort: (sort) => set({ priceSort: sort }),

      getFilteredProducts: () => {
        const state = get();
        const { products, searchQuery, favoritesOnly, priceSort  } = state;

        let filtered = [...products];

        // Фильтрация по избранным
        if (favoritesOnly) {
          filtered = filtered.filter(p => p.liked);
        }

        // Фильтрация по поисковому запросу
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          filtered = filtered.filter(product =>
            product.title.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
          );
        }

        // Сортировка по цене
        if (priceSort !== 'none') {
          filtered.sort((a, b) => {
            if (priceSort === 'price_asc') {
              return a.price - b.price; // От низкой к высокой
            } else {
              return b.price - a.price; // От высокой к низкой
            }
          });
        }

        return filtered;
      },


      toggleLike: (id) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, liked: !p.liked } : p
          ),
        })),
      removeProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),
      toggleFavoritesFilter: () =>
        set((state) => ({ favoritesOnly: !state.favoritesOnly })),
      addProduct: (productData) => {
        const state = get();

        const newId = state.products.length > 0
          ? Math.min(...state.products.map(p => p.id)) - 1
          : -1;

        const newProduct: Product = {
          ...productData,
          id: newId,
          isLocal: true,
          liked: false,
          rating: productData.rating || { rate: 0, count: 0 }
        };

        set((state) => ({
          products: [newProduct, ...state.products]
        }));
        

        return newProduct
      },

      updateProduct: (id, updates) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })),

      // Проверка, можно ли редактировать товар
      canEditProduct: (id) => {
        const state = get();
        const product = state.products.find(p => p.id === id);
        return product?.isLocal === true;
      },
    }),
    {
      name: "products-storage",
      partialize: (state) => ({ 
        products: state.products,
        // Не сохраняем searchQuery в localStorage
      })
    } // сохраняем в localStorage
  )
);