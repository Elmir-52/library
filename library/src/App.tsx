import { useEffect, useState } from 'react';
import MyContext from './MyContext';
import AppRoutes from './routes/routes';
import type { Book } from './types/types';

export default function App() {
  const [favorites, setFavorites] = useState<Book[]>([]);
  const [bookDetails, setBookDetails] = useState<Book | undefined>(undefined)
  console.log(favorites);

  useEffect(() => {
    function getFavoritesBooks(): void {
        const favoritesBooks: string | null = localStorage.getItem('FAVORITES_BOOKS');
        if (favoritesBooks) {
            setFavorites(JSON.parse(favoritesBooks));
        }
    }

    getFavoritesBooks();
  }, []);

  return (
    <>
      <MyContext.Provider value={ { favorites, setFavorites, bookDetails, setBookDetails } }>
        <AppRoutes/>
      </MyContext.Provider>
    </>
  )
}