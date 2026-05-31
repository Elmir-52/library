import { useContext } from 'react';
import './BookDetailsSection.css';
import MyContext from '../../MyContext';
import type { Book } from '../../types/types';

export default function BookDetailsSection() {
    const favorites: Book[] | undefined = useContext(MyContext)?.favorites;
    const bookDetails: Book | undefined = useContext(MyContext)?.bookDetails;
    const setFavorites: ((newFavorites: Book[]) => void) | undefined = useContext(MyContext)?.setFavorites;

    const existInFavorites = favorites?.find( b => b.key === bookDetails?.key );

    function changeFavorites() {

        if (existInFavorites) {
            const favoritesWithoutCurrentBook: Book[] | undefined = favorites?.filter(b => b.key !== bookDetails?.key);

            if (favoritesWithoutCurrentBook && setFavorites) {
                setFavorites(favoritesWithoutCurrentBook);
                localStorage.setItem('FAVORITES_BOOKS', JSON.stringify(favoritesWithoutCurrentBook));
            }
            
        } else {
            if (favorites && setFavorites && bookDetails) {
                const newFavorites = [...favorites, bookDetails];
                setFavorites(newFavorites);
                localStorage.setItem('FAVORITES_BOOKS', JSON.stringify(newFavorites));
            }
        }

    }

    return(
        <section className='book'>
            <img className="book__image" src={`https://covers.openlibrary.org/b/olid/${bookDetails?.cover_edition_key}-M.jpg`} />
            <div className="book__info">
                <div className="book__author">
                    Авторы: {bookDetails?.author_name ? bookDetails.author_name.map(el => ` ${el}`) : 'не известно'}
                </div>
                <div className="book__year-">
                    Первая публикация: {bookDetails?.first_publish_year ? `${bookDetails.first_publish_year} год` : 'не известно'}
                </div>
                <div className="book__language">
                    Переведённые языки: {bookDetails?.language ? bookDetails.language.map(el => ` ${el}`) : 'не известно'}
                </div>
                <button onClick={changeFavorites} className={`book__button-add ${existInFavorites ? 'book__button-add-active' : ''}`}>
                    {existInFavorites 
                        ? 'В избранном'
                        : 'В избранное'
                    }
                </button>
            </div>
        </section>
    )
}