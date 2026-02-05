// src/app/api/books/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { container } from '../../../../lib/container';
import { IBookService } from '../../../../lib/services/interfaces/book.service.interface';

const bookService = container.resolve<IBookService>('IBookService');

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const bookId = parseInt(params.id, 10);
        if (isNaN(bookId)) {
            return NextResponse.json({ error: 'Invalid book ID format' }, { status: 400 });
        }

        const book = await bookService.getBookById(bookId);
        if (!book) {
            return NextResponse.json({ error: 'Book not found' }, { status: 404 });
        }

        return NextResponse.json(book);
    } catch (error) {
        console.error(`Error in GET /api/books/${params.id}:`, error);
        return NextResponse.json({ error: 'Failed to fetch book' }, { status: 500 });
    }
}