import { BadRequestException, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Req, Res, UseFilters, UseGuards, UseInterceptors } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductException } from './product.exception';
import { ProductCustomExceptionFilter } from './product.exception.filter';
import { ProductService } from './product.service';
import { ProductGuard } from './product.guard';
import { ProductInteceptor } from './product.interceptor';
import { Request, Response } from 'express';

@Controller('product')
export class ProductController {
    constructor(private productService: ProductService) { }

    // get all products
    @Get('/find-all-products')
    @UseInterceptors(ProductInteceptor)
    @UseGuards(ProductGuard)
    getAllProducts(@Req() req: Request, @Res() res: Response): any {
        // throw new ProductException()
        return res.json(req.body)
    }
    // getallProducts(): string {
    //     return this.productService.getAllProducts()

    // }

    // get product by id
    @Get('/find-product-by-id/:id')
    getProductById(@Param('id', ParseIntPipe) id: string): string {
        console.log("Id Type is " + typeof (id))
        return this.productService.getProductById(id)
    }

    // add products
    @Post('/add-product')
    @UseFilters(ProductCustomExceptionFilter)
    addProduct(): string {
        // throw new BadRequestException()
        return this.productService.createProduct()
    }

    // update products
    @Put('/update-product')
    updateProduct(): string {
        return this.productService.updateProduct()
    }

    // delete products
    @Delete('/delete-product')
    deleteProduct(): string {
        return this.productService.deleteProduct()
    }

}
