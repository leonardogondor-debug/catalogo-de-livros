export interface Book {
    _id?: string;
    titulo: string;
    autor: string;
    status: "Lido" | "Não lido";
}