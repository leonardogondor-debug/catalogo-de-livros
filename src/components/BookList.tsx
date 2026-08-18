import React, { useEffect, useState } from "react";
import type { Book } from "../types/Book"; 
import { api } from "../services/api";
import BookItem from "./BookItem";

const BookList: React.FC = () => {
    const [livros, setLivros] = useState<Book[]>([]);

    const buscaLivro = async () => {
        try {
            const resposta = await api.get("/books");
            setLivros(resposta.data);
        } catch (error) {
            console.error("Erro ao buscar livro", error);
        }
    };

    const removeLivro = async (id: string) => {
        try {
            await api.delete(`/books/${id}`);
            setLivros(livros.filter(book => book._id !== id));
        } catch (error) {
            console.error("Erro ao remover livro:", error);
        }
    };

    const atualizaStatus = async (id: string, newStatus: "Lido" | "Não lido") => {
        try {
            await api.put(`/books/${id}`, {status: newStatus});
            setLivros(livros.map(book =>
                book._id === id ? { ...book, status: newStatus } : book
            ));
        } catch (error) {
            console.error("Erro ao atualizar status", error);
        }
    };

    useEffect(() =>{
        buscaLivro();
    }, []);

    return (
        <div>
            <h2>Livros</h2>
            {livros.map(book => (
                <BookItem key={book._id} 
                          book={book} 
                          onRemove={removeLivro} 
                          atualizaStatus={atualizaStatus}
                          />
            ))}
        </div>
    );
};

export default BookList;