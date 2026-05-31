import { useEffect, useRef } from "react";
import './Search.css';
import searchSvg from '../../../static/search.svg';
import searchWhiteSvg from '../../../static/search-white.svg';

interface SearchProps {
    searchQuery: string | undefined;
    setSearchQuery: (newSearchQuery: string | undefined) => void;
}

export default function Search({ searchQuery, setSearchQuery }: SearchProps) {
    const inputElement = useRef<HTMLInputElement>(null);
    const buttonElement = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        inputElement.current?.addEventListener('keydown', (event: KeyboardEvent) => {
            if (event.code === 'Enter') {
                setSearchQuery(inputElement.current?.value);
            }
        })

        if (inputElement.current !== null) {
            if (searchQuery) {
                inputElement.current.value = searchQuery;
            } else {
                inputElement.current.value = '';
            }
        }
    }, []);

    return (
        <section className="search">
            <div className="search__wrapper">
                <input ref={inputElement} type="text" placeholder="Найти книгу или автора...." className="search__input" />
                <img src={searchSvg} alt="иконка поиска" />
            </div>
            <button onClick={() => setSearchQuery(inputElement.current?.value)} ref={buttonElement} aria-label="искать">
                <img src={searchWhiteSvg} alt="иконка поиска"/>
            </button>
        </section>
    )
}