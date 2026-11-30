import type { Book } from "./Book";

interface kiirasProps {
  books: Book[];
}

export default function Kiiras({ books }: kiirasProps) {
  return (
    <>
      {books.map((book) => (
        <div
          className="card"
          style={{ width: "18rem", height: "18rem" }}
          key={book.id}
        >
          <div className="card-body">
            <label>Title: </label>
            <input type="text" value={book.title}></input>
            <label>Author: </label>
            <input type="text" value={book.author}></input>
            <label>Year: </label>
            <input type="text" value={book.year}></input>
            <label>Category: </label>
            <select value={book.category}>
              <option value="Dystopian">Dystopian</option>
              <option value="Classic">Classic</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Romance">Romance</option>
              <option value="Science Fiction">Science Fiction</option>
              <option value="Literary Fiction">Literary Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Thriller">Thriller</option>
            </select>
            <label>Available: </label>
            <input type="checkbox" checked={book.isAvailable}></input>
            <label>Rating: </label>
            <input type="number" value={book.rating}></input>
            <label>Cover Color: </label>
            <input type="text" value={book.coverColor}></input>
            <button className="btn btn-success">Mentes</button>
          </div>
        </div>
      ))}
    </>
  );
}
