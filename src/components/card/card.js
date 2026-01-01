import { DivComponent } from "../../common/div-component";
import './card.css';

export class Card extends DivComponent {
    constructor(appState, cardState) {
        super();
        this.appState = appState;
        this.cardState = cardState;
    }

    render() {
        this.el.classList.add('card');
        const existInFavorites = this.appState.favorites.find(
            b => b.key == this.cardState.key
        );

        this.el.innerHTML = `
            <a href="#book_details" class="card__image">
                <img src="https://covers.openlibrary.org/b/olid/${this.cardState.cover_edition_key}-M.jpg" alt="обложка" />
            </a>
            <div class="card__info">
                <div class="card__tag">
                    ${this.cardState.subject ? this.cardState.subject[0] : 'Не задано'}
                </div>
                <div class="card__name">
                    ${this.cardState.title}
                </div>
                <div class="card__author">
                    ${this.cardState.author_name ? this.cardState.author_name[0] : 'Не заданно'}
                </div>
                <div class="card__footer">
                    <button class="button__add ${existInFavorites ? 'button__active' : ''}">
                        ${existInFavorites 
                            ? '<img src="/static/favorites.svg" />'
                            : '<img src="/static/favorites-white.svg" />'
                        }
                    </button>
                </div>
            </div>
        `;

        this.el.querySelector('.card__image').addEventListener('click', () => {
            this.appState.bookDetails = this.cardState;
        });
        
        const button = this.el.querySelector('.button__add');
        button.addEventListener('click', () => {
            if (existInFavorites) {
                this.appState.favorites = this.appState.favorites.filter(b => b.key !== this.cardState.key);
                localStorage.setItem('FAVORITES_BOOKS', JSON.stringify(this.appState.favorites));
            } else {
                this.appState.favorites.push(this.cardState);
                localStorage.setItem('FAVORITES_BOOKS', JSON.stringify(this.appState.favorites));
            }
        });

        return this.el;
    }
}