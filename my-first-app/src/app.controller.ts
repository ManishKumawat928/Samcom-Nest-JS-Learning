import { BookService } from './book.service';
import { Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
@Controller("book")

// BookController.ts
export class BookController {
    constructor(private bookService: BookService) { }



    // add book
    @Post('/add')
    addBook(): string {
        return this.bookService.addBook()
    }
    // delete book
    @Delete('/delete')
    deleteBook(): string {
        return this.bookService.deleteBook()
    }
    // update book
    @Put('/update')
    updateBook(): string {
        return this.bookService.updateBook()
    }

    @Put('/update/:id')
    updateBookById(@Param('id') id: string): string {
        return this.bookService.updateBookById(id)
    }

    // find all book
    @Get('/find-all')
    findAllBooks(): string {
        return this.bookService.findBooks()
    }

    @Get('find-by-id/:id')
    findBookById(@Param('id') id: string): string {
        return this.bookService.findBookById(id)
    }
}