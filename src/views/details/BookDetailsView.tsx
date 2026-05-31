import { useContext } from "react";
import MyContext from "../../MyContext";
import type { Book } from "../../types/types";
import Header from "../../components/Header/Header";
import BookDetailsSection from "../../components/BookDetailsSection/BookDetailsSection";

export default function BookDetailsView() {
    const bookDetails: Book | undefined = useContext(MyContext)?.bookDetails;

    return (
        <div>
            <Header />
            <h1>{bookDetails?.title}</h1>
            <BookDetailsSection />
        </div>
    );
}