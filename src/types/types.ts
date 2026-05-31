export interface DataFromTheServer {
  docs: Book[];
  documentation_url: string;
  numFound: number;
  numFoundExact: boolean;
  num_found: number;
  offset: number;
  q: string;
  start: number;
}

export interface Book {
  author_key: string[];
  author_name: string[];
  cover_edition_key: string;
  cover_i: number;
  ebook_access: string;
  edition_count: number;
  first_publish_year: number;
  has_fulltext: boolean;
  ia: string[];
  ia_collection_s: string[];
  key: string;
  language: string[];
  lending_edition_s: string;
  lending_identifier_s: string;
  public_scan_b: boolean;
  title: string;
}

export interface MyContextObject {
    favorites: Book[] | undefined;
    setFavorites(newFavorites: Book[]): void;
    bookDetails: Book | undefined;
    setBookDetails(book: Book): void;
}