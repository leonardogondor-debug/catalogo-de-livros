import React, { useEffect, useState } from "react";
import { Book } from "../types/Book"; 
import { api } from "../services/api";
import BookItem from "./BookItem";

const BookList: React.FC = () => {
    const [livros, setLivros] = useState<Book[]>([]);

    const buscaLivro = async () => {
        try {
            const resposta = await api.get("/");
            setLivros(resposta.data);
        } catch (error) {
            console.error("Erro ao buscar livro", error);
        }
    };

    const removeLivro = async (id: string) => {
        try {
            await api.delete(`/${id}`);
            setLivros(livros.filter(book => book._id !== id));
        } catch (error) {
            console.error("Erro ao remover livro:", error);
        }
    };

    useEffect(() =>{
        buscaLivro();
    }, []);

    return (
        <div>
            <h2>Catalogo de Livros</h2>
            {livros.map(book => (
                <BookItem key={book._id} book={book} onRemove={removeLivro} />
            ))}
        </div>
    );
};

export default BookList;