import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `$${price}`;
}

export function getWhatsAppUrl(phone: string, message?: string): string {
  const baseUrl = "https://wa.me/";
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  const url = `${baseUrl}${cleanPhone}`;
  if (message) {
    return `${url}?text=${encodeURIComponent(message)}`;
  }
  return url;
}
