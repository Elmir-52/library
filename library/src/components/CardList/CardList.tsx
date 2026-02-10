import type { Book } from "../../types/types";
import Card from "../Card/Card";
import './CardList.css';

interface CardListProps {
    loading: boolean;
    cardList: Book[];
}

export default function CardList({ loading, cardList }: CardListProps) {
    if (loading) {
        return <p className="card_list__loader" >Loading...</p>
    }
    return (
        <section className="card_grid">
            {
                cardList.map((card: Book) => {
                    return <Card key={card.key} content={card} />
                })
            }
        </section>
    )
}