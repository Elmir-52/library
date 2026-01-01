import { AbstractView } from "../../common/view";
import onChange from 'on-change';
import { Header } from "../../components/header/header";
import { Details } from "../../components/details/details";


export class BookDetails extends AbstractView {
    constructor(appState) {
        super();
        this.appState = appState;
        this.appState = onChange(this.appState, this.appStateHook.bind(this));
        this.setTitle('Подробности книги');
    }

    destroy() {
        onChange.unsubscribe(this.appState);
    }

    appStateHook(path) {
        if (path === 'favorites') {
            this.render();
        }
    }

    render() {
        const main = document.createElement('div');
        main.innerHTML = `
            <h1>${this.appState.bookDetails.title}</h1>
        `;
        main.append(new Details(this.appState).render());
        this.app.innerHTML = '';
        this.app.append(main);
        this.renderHeader();
    }

    renderHeader() {
        const header = new Header(this.appState).render();
        this.app.prepend(header);
    }
}