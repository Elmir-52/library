import { useContext } from "react";
import Header from "../../components/Header/Header"
import MyContext from "../../MyContext";
import type { Book, MyContextObject } from "../../types/types";
import CardList from "../../components/CardList/CardList";

export default function FavoritesView() {
    const myContext: MyContextObject | undefined = useContext(MyContext);
    const favorites: Book[] | undefined = myContext?.favorites;

    return (
        <div>
            <Header />
            <h1>Избранные книги</h1>
            <CardList loading={false} cardList={favorites ? favorites : []} />
        </div>
    );
}