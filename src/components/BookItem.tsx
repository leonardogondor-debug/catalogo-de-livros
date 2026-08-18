import React from "react";
import  Book from "../types/Book";

interface BookItemProps {
    book: Book;
    onRemove: (id: string) => void;
}

const BookItem: React.FC<BookItemProps> = ({ book, onRemove }) => {
    return (
        <div>
            <strong>{book.titulo}</strong> - {book.autor} ({book.status})
            <button onClick={() => book._id && onRemove(book._id)}>Remover</button>
        </div>
    );
};

export default BookItem;