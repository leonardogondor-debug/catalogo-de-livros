import React, { useState } from "react";
import type { Book } from "../types/Book";
import { api } from "../services/api";

//define as propriedades esperadas pelo componente
interface BookFormProps {
    onAdd: () => void;
}

const BookForm: React.FC<BookFormProps> = ({ onAdd }) => {
    //cria estados locais
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [status, setStatus] = useState<"Lido" | "Não lido">("Não lido");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        //cria objeto com os dados do form
        const newLivro: Book = { titulo, autor, status};

        try {
            console.log(newLivro) 
            await api.post("/books", newLivro);
            onAdd(); //recarrega lista
            setTitulo("");
            setAutor("");
            setStatus("Não lido");
        } catch (error) {
            console.error("Error ao adicionar livro", error);
        }
    };

    return (
        <form className="grid grid-cols-1 lg:grid-cols-4 lg:h-20 border-4 m-2 p-2 rounded-lg" onSubmit={handleSubmit}>
            <input
              className="border-4 m-1 p-1 rounded-lg"
              type="text"
              placeholder="Titulo"
              value={titulo}
              onChange={e => setTitulo(e.target.value)}
              required
            />

            <input 
              className="border-4 m-1 p-1 rounded-lg"
              type="text"
              placeholder="Autor"
              value={autor}
              onChange={e => setAutor(e.target.value)}
              required
            />

            <select className="border-4 m-1 p-1 rounded-lg" value={status} onChange={e => setStatus(e.target.value as "Lido" | "Não lido")}>
                <option value="Não lido">Não lido</option>
                <option value="Lido">Lido</option>
            </select>
            <button  className="border-4 m-1 p-1 bg-green-400 hover:bg-green-300 rounded-lg" type="submit">Adicionar</button>
        </form>
    );
};

export default BookForm;