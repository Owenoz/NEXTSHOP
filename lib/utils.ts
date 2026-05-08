import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatUGX(amount: number | undefined | null): string {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return '0 UGX'
  }
  return `${amount.toLocaleString('en-UG')} UGX`
}

export function generateWhatsAppLink(productName: string, price: number): string {
  const message = `Hello, I am interested in ${productName} - Price: ${formatUGX(price)}. Is it available?`
  const phoneNumber = '256700000000' // Replace with actual business number
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
}

export const ugandanRegions = [
  { name: 'Kampala Central', fee: 5000 },
  { name: 'Wakiso', fee: 8000 },
  { name: 'Entebbe', fee: 10000 },
  { name: 'Mukono', fee: 12000 },
  { name: 'Jinja', fee: 15000 },
  { name: 'Mbarara', fee: 20000 },
  { name: 'Gulu', fee: 25000 },
  { name: 'Other Upcountry', fee: 30000 },
]
