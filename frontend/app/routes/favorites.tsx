import { Link } from "react-router-dom";
import { useProductsStore } from "@/store/productsStore";

export default function FavoritesPage() {
  const { products, removeProduct, toggleLike } = useProductsStore();
  const { getFilteredProducts } = useProductsStore();
  const favoriteProducts = getFilteredProducts().filter((p) => p.liked);

  // Фильтруем только избранные товары
  // const favoriteProducts = products.filter((p) => p.liked);

  if (favoriteProducts.length === 0) {
    return (
      <div className="p-6">
        <Link to="/products" className="text-blue-500 underline hover:text-blue-700">
          ← Вернуться обратно
        </Link>

        <div className="text-center mt-12">
          <div className="text-6xl mb-4">🤍</div>
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Нет избранных товаров</h2>
          <p className="text-gray-500 mb-6">Вы ещё не добавили товары в избранное.</p>
          <Link
            to="/products"
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
          >
            Показать все товары
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Link to="/products" className="text-blue-500 underline hover:text-blue-700">
            ← Вернуться обратно
          </Link>
          <h1 className="text-3xl font-bold mt-2">Избранные товары</h1>
          <p className="text-gray-600 mt-1">
            {favoriteProducts.length} {favoriteProducts.length === 1 ? 'товар' : (favoriteProducts.length >= 5) ? 'товаров' : 'товара'} в избранных
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
            ❤️ {favoriteProducts.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-10">
        {favoriteProducts.map((product) => (
          <div key={product.id} className="bg-[#f3d9bf65] rounded-xl shadow-sm p-4 flex flex-col justify-between hover:shadow-md transition-shadow">
            <Link to={`/products/${product.id}`} className="block">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-32 object-contain p-2"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2 font-sans">{product.title}</h3>
                <p className="text-gray-600 text-sm mb-2 line-clamp-2 font-sans">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-[#222] font-bold font-sans">${product.price}</span>
                  {product.isLocal && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                      Your Product
                    </span>
                  )}
                </div>
              </div>
            </Link>

            <div className="p-4 pt-0 flex justify-between items-center">
              <button
                onClick={() => toggleLike(product.id)}
                className="flex items-center gap-2 text-red-500 hover:text-red-700 transition-colors"
              >
                <span className="text-xl">
                  <img src="/img/checked-favorite.svg" alt="Remove from favorites" className="w-5 h-5" />
                </span>
                <span className="text-sm">Удалить</span>
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}