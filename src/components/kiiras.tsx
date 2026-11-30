import type { Book } from "./Book";

interface kiirasProps {
  books: Book[];
}

export default function Kiiras({ books }: kiirasProps) {
  return (
    <>
      {books.map((book) => (
        <div className="card" style={{ width: "18rem", height: "18rem" }} key={book.id}>
          <div className="card-body">
            <h5 className="card-title">{book.title}</h5>
            <p className="card-text">{book.author}</p>
            <p className="card-text">{book.year}</p>
            <p className="card-text">{book.category}</p>
            <p className="card-text">{book.isAvailable}</p>
            <p className="card-text">{book.rating}</p>
            <p className="card-text">{book.coverColor}</p>
          </div>
        </div>
      ))}
    </>
  );
}
