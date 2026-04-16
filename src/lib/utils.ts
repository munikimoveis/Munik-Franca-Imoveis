import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatArea(value: number): string {
  return `${value.toLocaleString("pt-BR")} m²`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function getWhatsAppLink(
  phone: string = "5541999317344",
  message: string = "Olá, estou no site e preciso de atendimento."
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppPropertyLink(
  propertyTitle: string,
  propertyCode: string
): string {
  const message = `Olá! Tenho interesse no imóvel: ${propertyTitle} (Ref: ${propertyCode}). Poderia me fornecer mais informações?`;
  return getWhatsAppLink("5541999317344", message);
}
