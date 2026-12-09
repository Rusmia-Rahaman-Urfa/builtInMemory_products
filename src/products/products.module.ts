import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

/**
 * ProductsModule encapsulates the products feature (controller + service).
 * Imported by AppModule to mount the /products routes.
 */
@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
