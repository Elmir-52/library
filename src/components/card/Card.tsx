import { useContext } from "react"
import MyContext from "../../MyContext"
import type { Book, MyContextObject } from "../../types/types";
import './Card.css';
import { Link } from "react-router";

interface CardProps {
    content: Book;
}

type SetFavorites = (booksArray: Book[]) => void;
type SetBookDetails = (book: Book) => void;

export default function Card({ content }: CardProps) {
    const myContext: MyContextObject | undefined = useContext(MyContext);
    const favorites: Book[] | undefined = myContext?.favorites;
    const setFavorites: SetFavorites | undefined = myContext?.setFavorites;
    const setBookDetails: SetBookDetails | undefined = myContext?.setBookDetails;

    const existInFavorites = favorites?.find( b => b.key === content.key );

    function changeFavorites() {

        if (existInFavorites) {
            const favoritesWithoutCurrentBook: Book[] | undefined = favorites?.filter(b => b.key !== content.key);

            if (favoritesWithoutCurrentBook && setFavorites) {
                setFavorites(favoritesWithoutCurrentBook);
                localStorage.setItem('FAVORITES_BOOKS', JSON.stringify(favoritesWithoutCurrentBook));
            }
            
        } else {
            if (favorites && setFavorites) {
                const newFavorites = [...favorites, content];
                setFavorites(newFavorites);
                localStorage.setItem('FAVORITES_BOOKS', JSON.stringify(newFavorites));
            }
        }

    }

    function changeBookDetails() {
        if (setBookDetails) {
            setBookDetails(content);
        }
    }

    return(
        <div className="card" key={content.key}>
            <Link to="/book_details" className="card__image" onClick={changeBookDetails}>
                <img src={`https://covers.openlibrary.org/b/olid/${content.cover_edition_key}-M.jpg`} alt="обложка" />
            </Link>
            <div className="card__info">
                <div className="card__name">
                    {content.title}
                </div>
                <div className="card__author">
                    {content.author_name ? content.author_name[0] : 'Не заданно'}
                </div>
                <div className="card__footer">
                    <button onClick={changeFavorites} className={ `button__add ${existInFavorites ? 'button__active' : ''}` }>
                        {existInFavorites 
                            ? <img src="/static/favorites.svg" />
                            : <img src="/static/favorites-white.svg" />
                        }
                    </button>
                </div>
            </div>
        </div>
    )
}