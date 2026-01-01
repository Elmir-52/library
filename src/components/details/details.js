import { DivComponent } from "../../common/div-component";
import './details.css';

export class Details extends DivComponent {
    constructor(appState) {
        super();
        this.appState = appState;
    }

    render() {
        this.el.classList.add('book');
        const existInFavorites = this.appState.favorites.find(
            b => b.key == this.appState.bookDetails.key
        );

        this.el.innerHTML = `
            <img class="book__image" src="https://covers.openlibrary.org/b/olid/${this.appState.bookDetails.cover_edition_key}-M.jpg" />
            <div class="book__info">
                <div class="book__author">
                    Авторы: ${this.appState.bookDetails.author_name ? this.appState.bookDetails.author_name.map(el => ` ${el}`) : 'не известно'}
                </div>
                <div class="book__year-">
                    Первая публикация: ${this.appState.bookDetails.first_publish_year ? `${this.appState.bookDetails.first_publish_year} год` : 'не известно'}
                </div>
                <div class="book__language">
                    Переведённые языки: ${this.appState.bookDetails.language ? this.appState.bookDetails.language.map(el => ` ${el}`) : 'не известно'}
                </div>
                <button class="book__button-add">
                    ${existInFavorites 
                        ? 'В избранном'
                        : 'В избранное'
                    }
                </button>
            </div>
        `;
        
        const button = this.el.querySelector('.book__button-add');
        button.addEventListener('click', () => {
            this.appState.favorites.push(this.appState.bookDetails);
            if (existInFavorites) {
                this.appState.favorites = this.appState.favorites.filter(b => b.key !== this.appState.bookDetails.key);
            }
        });

        return this.el;
    }
}