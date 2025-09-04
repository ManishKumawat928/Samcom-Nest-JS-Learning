import { Injectable, Param } from "@nestjs/common";

@Injectable()

export class BookService {
    addBook(): string {
        return "Book added successfully";
    }
    updateBook(): string {
        return "Book updated successfully";
    }

    updateBookById(id:string):string{
        return `Book with id ${id} updated successfully`
    }


    deleteBook(): string {
        return "Book deleted successfully";
    }
    findBooks(): string {
        return "All books retrieved successfully";
    }
    findBookById(id: string): string {
        return `Book with id ${id} retrieved successfully`;
    }


} 