// src/app/api/books/[id]/comments/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { container } from '../../../../../lib/container';
import { ICommentService } from '../../../../../lib/services/interfaces/comment.service.interface';

const commentService = container.resolve<ICommentService>('ICommentService');

export async function POST(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const bookId = parseInt(params.id, 10);
        if (isNaN(bookId)) {
            return NextResponse.json({ error: 'Invalid book ID format' }, { status: 400 });
        }

        const { author, commentText } = await req.json();
        const newComment = await commentService.addCommentToBook(bookId, author, commentText);
        
        return NextResponse.json({ message: 'Comment added successfully', comment: newComment }, { status: 201 });

    } catch (error: any) {
        console.error(`Error in POST /api/books/${params.id}/comments:`, error);
        if (error.message.includes('not found') || error.message.includes('cannot be empty')) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }
        return NextResponse.json({ error: 'Failed to add comment' }, { status: 500 });
    }
}