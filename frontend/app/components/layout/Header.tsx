import React from 'react'
import { Link } from 'react-router';
import { useProductsStore } from '@/store/productsStore';
import { SearchBar } from './SearchBar';

export const Header = () => {
    return (
        <header
            className="relative w-full h-90 flex justify-start flex-col bg-cover bg-center"
            style={{ backgroundImage: `url('/img/header.png')` }}
        >
            <div className="flex gap-4 ml-10">
                <Link
                    to="/products/favorites"
                    className="flex items-center gap-2 text-red-500 hover:text-red-700 font-medium mt-6 ml-6"
                >
                    <span>
                        <img src='/img/favorite.svg' alt="Favorite" />
                    </span>
                </Link>

                <SearchBar />

            </div>
            <Link
                to="/products"
                className="relative z-10 top-[80px] font-sans font-bold text-[50px] text-[#fff] uppercase tracking-wider mt-7 mx-auto w-fit block"
            >
                <h1 className='hover:text-orange-200 transition-colors'>
                    Products Store
                </h1>
            </Link>


        </header>
    )
}
