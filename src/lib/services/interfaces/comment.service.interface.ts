import { Comment } from '@prisma/client';

export interface ICommentService {
    addCommentToBook(
        bookId: number,
        author: string,
        commentText: string
    ): Promise<Comment>;
}