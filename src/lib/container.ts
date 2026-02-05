import 'reflect-metadata';
import { container } from 'tsyringe';
import { BookServiceImpl } from './services/book.service';
import { CommentServiceImpl } from './services/comment.service';
// Import the concrete implementations from their files
// Register services with their interface tokens
container.register('IBookService', { useClass: BookServiceImpl });
container.register('ICommentService', { useClass: CommentServiceImpl });

export { container };