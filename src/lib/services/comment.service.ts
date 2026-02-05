// src/lib/services/comment.service.ts
import { injectable } from 'tsyringe';
import { Comment, Book } from '@prisma/client';
import { prisma } from '../prisma';
import { ICommentService } from './interfaces/comment.service.interface';

@injectable()
export class CommentServiceImpl implements ICommentService {
    async addCommentToBook(
        bookId: number,
        author: string,
        commentText: string
    ): Promise<Comment> {
        if (!author || author.trim() === '' || !commentText || commentText.trim() === '') {
            throw new Error('Author and comment text cannot be empty.');
        }

        const book: Book | null = await prisma.book.findUnique({
            where: { id: bookId },
        });

        if (!book) {
            throw new Error(`Book not found with id: ${bookId}.`);
        }

        return prisma.comment.create({
            data: {
                author,
                commentText,
                bookId: bookId,
            },
        });
    }
}