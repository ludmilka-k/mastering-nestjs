import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}
  @Get()
  getProducts() {
    return this.productsService.getProducts();
  }

  @Get(':id')
  getProductById(@Param('id') id: string) {
    return this.productsService.getProductById(id);
  }

  @Post()
  addProducts(
    @Body('title') pTitle: string,
    @Body('description') pDescription: string,
    @Body('price') pPrice: number,
  ) {
    const returnedId = this.productsService.insertProducts(
      pTitle,
      pDescription,
      pPrice,
    );
    return { id: returnedId };
  }
}
