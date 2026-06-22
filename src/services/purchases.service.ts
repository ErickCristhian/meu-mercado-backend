import { PurchasesRepository } from '../repositories/purchases.repository';
import { normalizeUnit, calculateUnitPrice } from '../utils/unit-converter';

interface CreatePurchaseRequest {
  productId: string;
  sessionId: string;
  marketId: string;
  price: number;
  quantity: number;
  unit: string;
}

export class PurchasesService {
  constructor(private purchasesRepository: PurchasesRepository) {}

  /**
   * Registra uma nova compra, normalizando a unidade e calculando
   * o preço unitário e a variação em relação à compra anterior (RF-API-007).
   */
  async registerPurchase(data: CreatePurchaseRequest) {
    // Normalizar a unidade (ex: 500g -> 0.5kg)
    const { normalizedValue, baseUnit } = normalizeUnit(data.quantity, data.unit);
    
    // Calcular o preço unitário (preço por kg/l/un)
    const unitPrice = calculateUnitPrice(data.price, normalizedValue);

    // Buscar a compra anterior deste produto para calcular a variação
    const lastPurchase = await this.purchasesRepository.findLastByProductId(data.productId);
    
    let variationAbsolute = 0;
    let variationPercentage = 0;

    if (lastPurchase) {
      variationAbsolute = unitPrice - lastPurchase.unitPrice;
      variationPercentage = (variationAbsolute / lastPurchase.unitPrice) * 100;
    }

    // Criar o registro da compra
    const purchase = await this.purchasesRepository.create({
      price: data.price,
      quantity: data.quantity,
      unit: data.unit, // Salva a unidade original, ex: 'g'
      unitPrice,       // Salva o preço normalizado para comparação
      product: { connect: { id: data.productId } },
      session: { connect: { id: data.sessionId } },
      market: { connect: { id: data.marketId } },
    });

    return {
      ...purchase,
      variation: lastPurchase ? {
        absolute: variationAbsolute,
        percentage: variationPercentage,
        previousPrice: lastPurchase.unitPrice,
      } : null
    };
  }

  /**
   * Obtém o histórico completo de compras de um produto (RF-API-006)
   */
  async getProductHistory(productId: string) {
    return this.purchasesRepository.findByProductId(productId);
  }
}
