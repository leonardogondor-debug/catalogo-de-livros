import React from "react";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";


const App: React.FC = () => {
   return (
    <div className="font-serif text-lg text-center">
      <h1 className="text-5xl mt-2">Catalogo de Livros</h1>
      <BookForm onAdd={() => window.location.reload()} />
      <BookList />
    </div>
   );
  
};

export default App
