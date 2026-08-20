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
        <div className="flex justify-between items-center border-4 m-1 p-1 rounded-lg">
            <div className="flex items-center">
            <strong className="m-1">{book.titulo}</strong> - {book.autor} ({book.status})
            </div>
            <div className="flex flex-col sm:flex-row">
            <button className="border-4 m-1 p-2 w-30 bg-red-400 hover:bg-red-300 rounded-lg" onClick={() => book._id && onRemove(book._id)}>Remover</button>
            <button className={`border-4 m-1 p-1 w-30 lg:w-50 rounded-lg ${book.status === "Lido" ? "bg-red-400 hover:bg-red-300" : "bg-green-400 hover:bg-green-300"}`} onClick={alternaStatus}>
                {book.status === "Lido" ? "Marcar como não lido" : "Marcar como lido"}
            </button>
            </div>
        </div>
    );
};

export default BookItem;