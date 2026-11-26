// Sanitized, representative excerpt. The production repository is private.
// Context: "2. Normalize provider data before rendering" in README.md

type TokenRecord = {
  address: string;
  symbol: string;
  name: string;
  image?: string;
  priceUsd?: number;
  liquidityUsd?: number;
  source: string;
};

function normalizeToken(input: ProviderToken): TokenRecord {
  return {
    address: normalizeAddress(input.address),
    symbol: cleanSymbol(input.symbol) ?? "UNKNOWN",
    name: cleanName(input.name) ?? "Unknown token",
    image: resolveVerifiedImage(input),
    priceUsd: toPositiveNumber(input.priceUsd),
    liquidityUsd: toPositiveNumber(input.liquidityUsd),
    source: input.provider,
  };
}
