import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './products.model';

@Injectable()
export class ProductsService {
  private product: Product[] = [];

  insertProducts(title: string, description: string, price: number) {
    const id = Math.floor(Math.random() * Date.now()).toString(16);
    const newProduct = new Product(id, title, description, price);
    this.product.push(newProduct);
    return id;
  }

  getProducts() {
    return [...this.product];
  }

  getProductById(prodId: string) {
    const product = this.product.find((prod) => prod.id === prodId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return { ...product };
  }
}
