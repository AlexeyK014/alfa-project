import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import type { Route } from '../../+types/root';
import ProductsPage from '../products';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "TaskHub" },
    { name: "description", content: "Welcome to TaskHub!" },
  ];
}

const Homepage = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Редирект с корня на /products
    navigate("/products", { replace: true });
  }, [navigate]);

  return (
    <div className='w-full h-full flex items-center justify-center'>
      <ProductsPage />
    </div>
  )
}

export default Homepage;