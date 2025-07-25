import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './products.model';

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

  @Put(':id')
  updateProduct(@Param('id') id: string, @Body() productData: Product) {
    return this.productsService.updateProduct(id, productData);
  }
  @Patch(':id')
  partialUpdate(@Param('id') id: string, @Body() productData: Product) {
    return this.productsService.partialUpdate(id, productData);
  }

  @Delete(':id')
  removeProduct(@Param('id') id: string) {
    this.productsService.removeProduct(id);
    return { message: 'Product deleted successfully' };
  }
}
