import { BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Post, UseFilters, UseGuards, ValidationPipe } from '@nestjs/common';
import { BookDto } from './data/book.dto';
import { BookException } from './book.exception';
import { BookCustomExceptionFilter } from './book.exception.filter';
import { BookGuard } from './book.guard';

@Controller('book')
export class BookController {
    @Get()
    // @UseFilters(BookCustomExceptionFilter)
    // @UseGuards(new BookGuard)
    findAllBooks(): string {
        return "All books found";
        // throw new BadRequestException()

    }

    @Get('/:id')
    findById(@Param('id', ParseIntPipe) id: number): string {
        console.log(`Id type : ${typeof (id)}`);
        return "Book found by id";

    }

    @Post('/add')
    createBook(@Body(new ValidationPipe()) book: BookDto): string {
        return "New book created";
    }
}
