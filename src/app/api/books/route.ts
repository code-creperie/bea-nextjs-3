// src/app/api/books/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { container } from '../../../lib/container';
import { IBookService } from '../../../lib/services/interfaces/book.service.interface';

const bookService = container.resolve<IBookService>('IBookService');

export async function GET() {
    try {
        const books = await bookService.getAllBooks();
        return NextResponse.json({ books });
    } catch (error) {
        console.error('Error in GET /api/books:', error);
        return NextResponse.json({ error: 'Failed to fetch books' }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const { name, description } = await req.json();
        const newBook = await bookService.createBook(name, description);
        return NextResponse.json({ book: newBook }, { status: 201 });
    } catch (error: any) {
        console.error('Error in POST /api/books:', error);
        if (error.message.includes('cannot be empty')) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }
        return NextResponse.json({ error: 'Failed to create book' }, { status: 500 });
    }
}