// routes/product-detail.tsx
import type { Product } from "@/store/productsStore";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useProductsStore } from "../store/productsStore";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, toggleLike, setProducts  } = useProductsStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      navigate("/products");
      return;
    }

    const fetchProduct = async () => {
      try {
        setLoading(true);
        // Сначала проверяем есть ли товар в нашем store
        const existingProduct = products.find(p => p.id === parseInt(id));

        if (existingProduct) {
          setProduct(existingProduct);
        } else {
          // Если нет в store, загружаем из API
          const response = await fetch(`https://fakestoreapi.com/products/${id}`);
          if (!response.ok) throw new Error('Product not found');
          const productData = await response.json();
          const newProduct = { ...productData, liked: false };
          setProducts([...products, newProduct]);
          setProduct(productData);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        navigate("/products");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate, products]);

  useEffect(() => {
    if (id) {
      const productId = parseInt(id);
      const currentProduct = products.find(p => p.id === productId);
      if (currentProduct && product?.liked !== currentProduct.liked) {
        setProduct(currentProduct);
      }
    }
  }, [products, id, product?.liked]);

  if (loading) {
    return (
      <div className="p-6">
        <Link to="/products" className="text-blue-500 underline">← Back to Products</Link>
        <div className="flex justify-center items-center h-64">
          <div>Загрузка товара...</div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-6">
        <Link to="/products" className="text-blue-500 underline">← Вернуться обратно</Link>
        <div className="text-center mt-8">
          <h2 className="text-2xl font-bold text-red-600">Товар не найден</h2>
        </div>
      </div>
    );
  }

  const handleLike = () => {
    if (product) {
      toggleLike(product.id);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <Link to="/products" className="text-blue-500 underline hover:text-blue-700">
        ← Вернуться обратно
      </Link>

      <div className="flex flex-col md:flex-row gap-8 mt-6">
        <div className="md:w-1/2">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-96 object-contain rounded-lg border bg-white p-4"
          />
        </div>

        {/* Информация о товаре */}
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>

          <div className="mt-4 flex items-center gap-4">
            <p className="text-2xl font-bold text-blue-600">${product.price}</p>
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
              In Stock
            </span>
          </div>

          <div>
            <span className="font-medium">Категория:</span>
            <span className="ml-2 text-gray-600 capitalize">{product.category}</span>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Описание</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          <div className="mt-8 flex gap-4">
            

            {product.isLocal && (
              <Link
                to={`/products/${product.id}/edit`}
                className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition"
              >
                Редактировать товар
              </Link>
            )}

            <button
              onClick={handleLike}
              className="border  px-6 py-3 rounded-lg  transition cursor-pointer"
            >
              {product.liked
                ? (
                  <span className="flex flex-row items-center">
                    <img src="/img/checked-favorite.svg" alt="Remove from favorites" className="w-5 h-5 " />
                    <span className="ml-2">Добавить в избранное</span>
                  </span>
                )
                : (
                  <span className="flex flex-row items-center">
                    <img src="/img/favorites.svg" alt="Add to favorites" className="w-5 h-5 filter brightness-50 cursor-pointer" />
                    <span className="ml-2">Добавить в избранное</span>
                  </span>
                )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}