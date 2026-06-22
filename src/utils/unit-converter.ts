/**
 * Normaliza a unidade fornecida para uma base padrão e retorna o fator de conversão
 * para o cálculo de preço unitário correto.
 * 
 * Ex: 500g -> unidade base "kg", com valor real "0.5" kg.
 */
export function normalizeUnit(value: number, unit: string): { normalizedValue: number, baseUnit: string } {
  const lowerUnit = unit.toLowerCase().trim();

  switch (lowerUnit) {
    case 'g':
    case 'grama':
    case 'gramas':
      return { normalizedValue: value / 1000, baseUnit: 'kg' };
    
    case 'kg':
    case 'quilo':
    case 'quilos':
      return { normalizedValue: value, baseUnit: 'kg' };
    
    case 'ml':
    case 'mililitro':
    case 'mililitros':
      return { normalizedValue: value / 1000, baseUnit: 'l' };

    case 'l':
    case 'litro':
    case 'litros':
      return { normalizedValue: value, baseUnit: 'l' };
    
    case 'un':
    case 'unidade':
    case 'unidades':
    default:
      return { normalizedValue: value, baseUnit: 'un' };
  }
}

/**
 * Calcula o preço unitário de um produto baseado no seu valor e unidade normalizada.
 * @param price Preço total pago
 * @param normalizedValue Valor quantitativo na unidade base (ex: 0.5 para 500g)
 */
export function calculateUnitPrice(price: number, normalizedValue: number): number {
  if (normalizedValue <= 0) return 0;
  return price / normalizedValue;
}
