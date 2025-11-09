import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useProductsStore } from "@/store/productsStore";
import { Button } from "@/components/ui/button";

export default function ProductsPage() {
  const {
    products,
    setProducts,
    removeProduct,
    toggleLike,
    searchQuery,
    priceSort,
    getFilteredProducts,
    setSearchQuery,
    setPriceSort, 
  } = useProductsStore();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1); // Текущая страница
  const itemsPerPage = 10; // Товаров на странице

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error("Failed to load products");
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, [setProducts]);

  // Сбрасываем на первую страницу при изменении фильтров
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, priceSort]);

  // Функция для сброса поиска
  const handleResetSearch = () => {
    setSearchQuery("");
  };

  // Функция для сброса сортировки
  const handleResetSort = () => {
    setPriceSort('none');
  };

  // Используем отфильтрованные товары
  const filteredProducts = getFilteredProducts();

  // Пагинация
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Функции для навигации по страницам
  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isLoading) return <div className="p-6 text-center">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">Error: {error}</div>;

  return (
    <div className="">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold font-sans">
            Товары ({filteredProducts.length})
            {totalPages > 1 && ` • Страница ${currentPage} из ${totalPages}`}
          </h1>
          <div className="flex flex-wrap gap-2 mt-2">
            {searchQuery && (
              <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                Поиск: "{searchQuery}"
                <button onClick={handleResetSearch} className="text-blue-600 hover:text-blue-800">
                  ×
                </button>
              </span>
            )}
            
            {priceSort !== 'none' && (
              <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                {priceSort === 'price_asc' ? 'Цена: ↓ низкая' : 'Цена: ↑ высокая'}
                <button onClick={handleResetSort} className="text-green-600 hover:text-green-800">
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-4">
          <Button asChild variant="outline">
            <Link to="/products/create-product" className="flex items-center gap-2">
              Создать товар
            </Link>
          </Button>
        </div>
      </div>

      {/* Панель фильтров */}
      <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Сортировка по цене:</span>
          <select 
            value={priceSort}
            onChange={(e) => setPriceSort(e.target.value as any)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="none">Без сортировки</option>
            <option value="price_asc">От низкой к высокой</option>
            <option value="price_desc">От высокой к низкой</option>
          </select>
        </div>

        {/* Сброс всех фильтров */}
        {(searchQuery || priceSort !== 'none') && (
          <button
            onClick={() => {
              handleResetSearch();
              handleResetSort();
            }}
            className="text-sm text-gray-600 hover:text-gray-800 underline"
          >
            Сбросить все фильтры
          </button>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-gray-600 mb-2">
            {searchQuery ? "Товары не найдены" : "Нет товаров"}
          </h2>
          <p className="text-gray-500">
            {searchQuery
              ? `По запросу "${searchQuery}" ничего не найдено`
              : "Попробуйте изменить поисковый запрос"
            }
          </p>

          {searchQuery && (
            <button
              onClick={handleResetSearch}
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition mt-10"
            >
              Показать все товары
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Информация о пагинации */}
          <div className="mb-4 text-sm text-gray-600">
            Показано {startIndex + 1}-{Math.min(endIndex, filteredProducts.length)} из {filteredProducts.length} товаров
          </div>

          {/* Сетка товаров */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-10">
            {currentProducts.map((product) => (
              <div key={product.id} className="bg-[#f3d9bf65] rounded-xl shadow-sm p-4 flex flex-col justify-between hover:shadow-md transition-shadow">
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-32 object-contain p-2"
                  />
                  <h3 className="font-semibold text-lg mb-2 font-sans">{product.title}</h3>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2 font-sans">{product.description}</p>
                  <p className="text-[#222] font-bold font-sans">${product.price}</p>
                </Link>

                <div className="flex justify-between items-center mt-3">
                  <button
                    onClick={() => toggleLike(product.id)}
                    className="p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all"
                  >
                    {product.liked ? (
                      <img src="/img/checked-favorite.svg" alt="Remove from favorites" className="w-5 h-5" />
                    ) : (
                      <img src="/img/favorites.svg"
                        alt="Add to favorites"
                        className="w-5 h-5 filter brightness-50 cursor-pointer"
                      />
                    )}
                  </button>

                  <div className="flex gap-2">
                    {product.isLocal && (
                      <Link
                        to={`/products/${product.id}/edit-product`}
                        className="bg-green-500 text-white px-3 py-1 rounded text-sm"
                      >
                        Edit
                      </Link>
                    )}

                    <button
                      onClick={() => removeProduct(product.id)}
                      className="p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all"
                    >
                      <img src="/img/delete.svg"
                        alt="Delete product"
                        className="w-5 h-5 filter brightness-50 cursor-pointer"
                      />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Пагинация */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-8 mb-4">
              {/* Кнопка "Назад" */}
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-md ${
                  currentPage === 1
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-[#f1810a7a] text-white hover:bg-[#d6740b94]'
                }`}
              >
                ← Назад
              </button>

              {/* Номера страниц */}
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`w-10 h-10 rounded-md ${
                      currentPage === page
                        ? 'bg-[#f1810a7a] text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              {/* Кнопка "Вперед" */}
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-md ${
                  currentPage === totalPages
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-[#f1810a7a] text-white hover:bg-[#d6740b94]'
                }`}
              >
                Вперед →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}