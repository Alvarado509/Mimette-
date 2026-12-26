import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number;
  label: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rate: 1, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, label: 'GBP (£)' },
};

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (usdAmount: number, showDecimals?: boolean) => string;
}

const CURRENCY_KEY = 'mimette_currency_v1';

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: 'USD',
  setCurrency: () => {},
  formatPrice: (amount) => `$${amount}`,
});

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_KEY);
      if (saved === 'USD' || saved === 'EUR' || saved === 'GBP') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'USD';
  });

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_KEY, currency);
    } catch {
      // Ignore storage errors
    }
  }, [currency]);

  const setCurrency = (code: CurrencyCode) => setCurrencyState(code);

  const formatPrice = (usdAmount: number, showDecimals = false) => {
    const cfg = CURRENCIES[currency];
    const converted = usdAmount * cfg.rate;
    const formatted = showDecimals
      ? converted.toFixed(2)
      : Number.isInteger(converted)
        ? String(converted)
        : converted % 1 === 0
          ? String(converted)
          : String(Math.round(converted));
    return `${cfg.symbol}${formatted}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
