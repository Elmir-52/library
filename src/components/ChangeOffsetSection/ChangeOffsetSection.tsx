import type { Book } from "../../types/types";
import type { Offset } from "../../views/main/MainView";
import './ChangeOffsetSection.css';

interface ChangeOffsetSectionProps {
    cardList: Book[];
    offset: Offset;
    setOffset: (newOffset: Offset) => void;
}

export default function ChangeOffsetSection({ cardList, offset, setOffset }: ChangeOffsetSectionProps) {
    function chanfeOffsetToMinus() {
        if (offset.numOffset !== 0) {
            setOffset(
                {
                    countOffset: offset.countOffset + 1,
                    numOffset: offset.numOffset - 9
                }
            );
        }
    }

    function chanfeOffsetToPlus() {
        setOffset(
            {
                countOffset: offset.countOffset + 1,
                numOffset: offset.numOffset + 9
            }
        );
    }

    return (
        <section className={cardList.length < 9 ? "none" : "card_arrow"}>
            <button onClick={chanfeOffsetToMinus} className="button_arrow back">
                <img src="/static/arrow_back.svg" />Предыдущая страница
            </button>
            <button onClick={chanfeOffsetToPlus} className="button_arrow forward">
                Следующая страница<img src="/static/arrow_forward.svg" />
            </button>
        </section>
    );
}