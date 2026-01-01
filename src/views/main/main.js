import { AbstractView } from "../../common/view.js";
import onChange from 'on-change';
import { Header } from "../../components/header/header.js";
import { Search } from "../../components/search/search.js";
import { CardList } from "../../components/list/card-list.js";
import { Footer } from "../../components/footer/footer.js";

export class MainView extends AbstractView {
    state = {
        list: [],
        numFound: 0,
        loading: false,
        searchQuery: undefined,
        offset: 0,
        limit: 9
    };

    constructor(appState) {
        super();
        this.appState = appState;
        this.appState = onChange(this.appState, this.appStateHook.bind(this));
        this.state = onChange(this.state, this.stateHook.bind(this));
        this.setTitle('Поиск книг');
    }

    destroy() {
        onChange.unsubscribe(this.appState);
        onChange.unsubscribe(this.state);
    }

    appStateHook(path) {
        if (path === 'favorites') {
            this.render();
        }
    }

    async stateHook(path) {
        if (path === 'searchQuery' || path === 'offset') {
            this.state.loading = true;
            const data = await this.loadList(this.state.searchQuery, this.state.offset, this.state.limit);
            this.state.loading = false;
            console.log(data);
            this.state.numFound = data.numFound;
            this.state.list = data.docs;
            if (path === 'searchQuery') {
                this.state.offset = 0;
            }
        }

        if (path === 'list' || path === 'loading') {
            this.render();
        }
    }

    async loadList(q, offset, limit) {
        const res = await fetch(`https://openlibrary.org/search.json?q=${q}&offset=${offset}&limit=${limit}`);
        return res.json();
    }

    render() {
        const main = document.createElement('div');
        const h1Element = document.createElement('h1');
        h1Element.innerHTML = `
            <h1 style="font-size: 30px;">Найдено книг - ${this.state.numFound}</h1>
        `;
        main.append(new Search(this.state).render());
        main.append(h1Element);
        main.append(new CardList(this.appState, this.state).render());
        main.append(new Footer(this.state).render());
        this.app.innerHTML = '';
        this.app.append(main);
        this.renderHeader();
    }

    renderHeader() {
        const header = new Header(this.appState).render();
        this.app.prepend(header);
    }
}