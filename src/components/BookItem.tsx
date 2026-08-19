import React from "react";
import type { Book } from "../types/Book";

//define as propriedades que o componente recebe
interface BookItemProps {
    book: Book;
    onRemove: (id: string) => void;
    atualizaStatus: (id: string, newStatus: "Lido" | "Não lido") => void;
}

const BookItem: React.FC<BookItemProps> = ({ book, onRemove, atualizaStatus }) => {
    ///funcao que alterna o status do livro
    const alternaStatus = () => {
        const newStatus = book.status === "Lido" ? "Não lido" : "Lido";
        if (book._id) {
            atualizaStatus(book._id, newStatus);
        }  
    };
   
    return (
        <div>
            <strong>{book.titulo}</strong> - {book.autor} ({book.status})
            <button onClick={() => book._id && onRemove(book._id)}>Remover</button>
            <button onClick={alternaStatus}>
                {book.status === "Lido" ? "Marcar como não lido" : "Marcar como lido"}
            </button>
        </div>
    );
};

export default BookItem;