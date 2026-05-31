import { useContext } from "react";
import { Link } from "react-router";
import MyContext from "../../MyContext";
import type { MyContextObject } from "../../types/types";
import './Header.css';
import logoSvg from '../../../static/logo.svg';
import searchSvg from '../../../static/search.svg';
import favoritesSvg from '../../../static/favorites.svg';

export default function Header() {
    const myContext: MyContextObject | undefined = useContext(MyContext);

    return (
        <header className="header">
            <div>
                <img src={logoSvg} alt="логотип" />
            </div>
            <div className="menu">
                <Link className="menu__item" to="/">
                    <img src={searchSvg} alt="поиск иконка" />
                    Поиск книг
                </Link>
                <Link className="menu__item" to="/favorites">
                    <img src={favoritesSvg} alt="избранное иконка" />
                    Избранное
                    <div className="menu__counter">
                        {myContext?.favorites?.length}
                    </div>
                </Link>
            </div>
        </header>
    )
}