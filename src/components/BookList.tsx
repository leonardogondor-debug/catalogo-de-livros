import React, { useEffect, useState } from "react";
import type { Book } from "../types/Book"; 
import { api } from "../services/api";
import BookItem from "./BookItem";

const BookList: React.FC = () => {
    //cria estado local para armazenar a lista de livros
    const [livros, setLivros] = useState<Book[]>([]);

    //busca livro da api e atualiza o estado
    const buscaLivro = async () => {
        try {
            const resposta = await api.get("/books");
            setLivros(resposta.data);
        } catch (error) {
            console.error("Erro ao buscar livro", error);
        }
    };
    
    //remove livro da api
    const removeLivro = async (id: string) => {
        try {
            await api.delete(`/books/${id}`);
            setLivros(livros.filter(book => book._id !== id));
        } catch (error) {
            console.error("Erro ao remover livro:", error);
        }
    };

    //atualiza status e mostra a mudança no estado local
    const atualizaStatus = async (id: string, newStatus: "Lido" | "Não lido") => {
        try {
            //encontra livro
            const livro = livros.find(b => b._id === id);
            if (!livro) return;

            // remove id e envia objeto completo
            const { _id, ...resto } = livro;
            const atualizado = { ...resto, status: newStatus};

            //envia a api
            await api.put(`/books/${id}`, atualizado);

            //atualiza estado local
            setLivros(livros.map(book => 
                book._id === id ? { ...livro, status: newStatus} : book
            ));
        } catch (error) {
            console.error("Erro ao atualizar status", error);
        }
    };

    //executa apenas uma vez ao montar o componenete carrega a lista inicial
    useEffect(() =>{
        buscaLivro();
    }, []);

    return (
        <div>
            <h2 className="text-2xl">Livros</h2>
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