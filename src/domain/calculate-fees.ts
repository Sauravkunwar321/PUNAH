export type FeeBreakdown = {
  sellerFeePaisa: number;
  buyerProtectionFeePaisa: number;
  sellerReceivesPaisa: number;
};

const SELLER_FEE_RATE = 0.08;
const MINIMUM_SELLER_FEE_PAISA = 10_000;
const BUYER_PROTECTION_FEE_PAISA = 14_900;

export function calculateFees(itemPricePaisa: number): FeeBreakdown {
  if (!Number.isInteger(itemPricePaisa) || itemPricePaisa <= 0) {
    throw new Error("Item price must be a positive integer in paisa.");
  }

  const sellerFeePaisa = Math.max(
    MINIMUM_SELLER_FEE_PAISA,
    Math.round(itemPricePaisa * SELLER_FEE_RATE),
  );

  return {
    sellerFeePaisa,
    buyerProtectionFeePaisa: BUYER_PROTECTION_FEE_PAISA,
    sellerReceivesPaisa: itemPricePaisa - sellerFeePaisa,
  };
}
