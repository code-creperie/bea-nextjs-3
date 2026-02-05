import { Book } from '@prisma/client';

export interface IBookService {
    getAllBooks(): Promise<Book[]>;
    getBookById(id: number): Promise<Book | null>;
    createBook(name: string, description: string): Promise<Book>;
}