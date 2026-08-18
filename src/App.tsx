import React from "react";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";

const App: React.FC = () => {
   return (
    <div>
      <h1>Biblioteca React + TS</h1>
      <BookForm onAdd={() => window.location.reload()} />
      <BookList />
    </div>
   );
  
};

export default App
