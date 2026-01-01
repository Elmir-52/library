import { DivComponent } from "../../common/div-component";
import './footer.css'

export class Footer extends DivComponent {
    constructor(parentState) {
        super();
        this.parentState = parentState;
    }

    render() {
        this.el.classList.add('card_arrow');
        this.el.classList.add('none');
        if (this.parentState.list.length > 0) {
            this.el.classList.remove('none');
        }
        this.el.innerHTML = `
            <button class="button_arrow back">
                <img src="/static/arrow_back.svg" />Предыдущая страница
            </button>
            <button class="button_arrow forward">
                Следующая страница<img src="/static/arrow_forward.svg" />
            </button>
        `;

        this.el.querySelector('.back').addEventListener('click', () => {
            if (this.parentState.offset !== 0) {
                this.parentState.offset = this.parentState.offset - 9;
            }
        });
        this.el.querySelector('.forward').addEventListener('click', () => {
            this.parentState.offset = this.parentState.offset + 9;
        });

        return this.el;
    }
}