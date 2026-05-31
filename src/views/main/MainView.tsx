import { useEffect, useState } from "react";
import type { Book, DataFromTheServer } from "../../types/types";
import Header from "../../components/Header/Header";
import Search from "../../components/Search/Search";
import CardList from "../../components/CardList/CardList";
import ChangeOffsetSection from "../../components/ChangeOffsetSection/ChangeOffsetSection";

export interface Offset {
    countOffset: number;
    numOffset: number;
}

export default function MainView() {
    const [cardList, setCardList] = useState<Book[]>([]);
    const [numFound, setNumFound] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(false);
    const [searchQuery, setSearchQuery] = useState<string | undefined>(undefined);
    const [offset, setOffset] = useState<Offset>({
        countOffset: 0,
        numOffset: 0
    });
    const limit: number = 9;

    async function loadList(q: string | undefined, offset: number, limit: number) {
        const res = await fetch(`https://openlibrary.org/search.json?q=${q}&offset=${offset}&limit=${limit}`);
        return res.json();
    }

    useEffect(() => {
        
        async function search() {
            setLoading(true);
            const data: DataFromTheServer = await loadList(searchQuery, 0, limit);
            setLoading(false);
            console.log(data);
            setNumFound(data.numFound);
            setCardList(data.docs);
            if (offset.numOffset) {
                setOffset(
                    {
                        countOffset: 0,
                        numOffset: 0
                    }
                );
            }
        }

        if (searchQuery) {
            search();
        }

    }, [searchQuery]);

    useEffect(() => {
        
        async function search() {
            setLoading(true);
            const data = await loadList(searchQuery, offset.numOffset, limit);
            setLoading(false);
            console.log(data);
            setNumFound(data.numFound);
            setCardList(data.docs);
        }

        if ((offset.numOffset || offset.countOffset) && searchQuery) {
            search();
        }

    }, [offset]);

    return (
        <>
            <Header />
            <Search searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <h1>Найдено книг - {numFound}</h1>
            <CardList loading={loading} cardList={cardList} />
            <ChangeOffsetSection 
                cardList={cardList} 
                offset={offset} 
                setOffset={setOffset} 
            />
        </>
    );
}