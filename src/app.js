import { BookDetails } from "./views/book-details/book-details";
import { FavoritesView } from "./views/favorites/favorites";
import { MainView } from "./views/main/main";

class App {
    routes = [
        { path: "", view: MainView },
        { path: "#favorites", view: FavoritesView},
        { path: "#book_details", view: BookDetails}
    ];
    appState = {
        favorites: this.localStorageBooks(),
        bookDetails: ''
    };

    localStorageBooks() {
        const favoritesBooks = localStorage.getItem('FAVORITES_BOOKS');
        if (favoritesBooks) {
            return JSON.parse(favoritesBooks);
        } else {
            return [];
        }
    }

    constructor() {
        window.addEventListener('hashchange', this.route.bind(this));
        this.route();
    }

    route() {
        if (this.currentView) {
            this.currentView.destroy();
        }
        const view = this.routes.find(r => r.path == location.hash).view;
        this.currentView = new view(this.appState);
        this.currentView.render();
    }
}

new App();