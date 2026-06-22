import { ProductsRepository } from '../repositories/products.repository';

interface CreateProductRequest {
  name: string;
  baseUnit: string;
}

/**
 * Serviço responsável pelas regras de negócio da entidade Produto.
 */
export class ProductsService {
  constructor(private productsRepository: ProductsRepository) {}

  /**
   * Cria um novo produto garantindo que possui nome e unidade base (ex: kg, un).
   */
  async createProduct({ name, baseUnit }: CreateProductRequest) {
    if (!name) {
      throw new Error('Name is required');
    }
    
    return this.productsRepository.create({ name, baseUnit });
  }

  /**
   * Obtém um produto e lança um erro caso não seja encontrado.
   */
  async getProduct(id: string) {
    const product = await this.productsRepository.findById(id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  /**
   * Retorna a lista de produtos.
   */
  async listProducts() {
    return this.productsRepository.findAll();
  }

  /**
   * Atualiza os dados de um produto existente.
   */
  async updateProduct(id: string, data: { name?: string; baseUnit?: string }) {
    await this.getProduct(id); // Garante que o produto existe
    return this.productsRepository.update(id, data);
  }
}
