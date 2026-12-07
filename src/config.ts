export const BUSINESS = {
  displayName: 'Massas para pesca',
  city: 'Guariba-SP',
  whatsappNumber: '5516999999999',
} as const

export const PRODUCTS = [
  { id: 'p22', name: 'P22', pricePer500g: 8.5 },
  { id: 'p28', name: 'P28', pricePer500g: 9 },
  { id: 'p32', name: 'P32', pricePer500g: 9.5 },
  { id: 'p40', name: 'P40', pricePer500g: 10.5 },
  { id: 'banana', name: 'Banana', pricePer500g: 9 },
  { id: 'atrativos-termicos', name: 'Atrativos térmicos', pricePer500g: 11 },
  { id: 'coelho-farelo-arroz', name: 'Ração de coelho — farelo de arroz', pricePer500g: 7.5 },
  { id: 'coelho-farinha', name: 'Ração de coelho — farinha', pricePer500g: 8 },
  { id: 'massa-de-fundo', name: 'Massa de fundo', pricePer500g: 9.5 },
] as const

export const QUANTITIES = [
  { value: 500, label: '500 g' },
  { value: 1000, label: '1 kg' },
  { value: 2000, label: '2 kg' },
  { value: 5000, label: '5 kg' },
  { value: 10000, label: '10 kg' },
  { value: 25000, label: '25 kg' },
] as const

export const CONFIG = {
  brand: BUSINESS.displayName,
  accent: '#d8ff72',
  bg: '#082d3b',
  durationMs: { short: 120, medium: 240, long: 600 },
  tier: {
    high: { dprMax: 2, particles: 3200 },
    medium: { dprMax: 1.5, particles: 1200 },
    low: { dprMax: 1, particles: 400 },
  },
} as const
