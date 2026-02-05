// src/lib/services/book.service.ts
import { injectable } from 'tsyringe';
import { Book } from '@prisma/client';
import { prisma } from '../prisma';
import { IBookService } from './interfaces/book.service.interface';

@injectable()
export class BookServiceImpl implements IBookService {
    async getAllBooks(): Promise<Book[]> {
        return prisma.book.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async getBookById(id: number): Promise<Book | null> {
        return prisma.book.findUnique({
            where: { id },
            include: {
                comments: {
                    orderBy: { createdAt: 'asc' },
                },
            },
        });
    }

    async createBook(name: string, description: string): Promise<Book> {
        if (!name || name.trim() === '' || !description || description.trim() === '') {
            throw new Error('Book name and description cannot be empty.');
        }

        return prisma.book.create({
            data: {
                name,
                description,
            },
        });
    }
}