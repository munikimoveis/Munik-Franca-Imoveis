export interface Property {
  id: string;
  code: string;
  title: string;
  slug: string;
  description: string;
  transaction_type: "venda" | "locacao" | "ambos";
  property_type: string;
  neighborhood: string;
  city: string;
  state: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  area_total?: number;
  area_built?: number;
  bedrooms: number;
  suites: number;
  bathrooms: number;
  parking_spots: number;
  price: number;
  condo_fee?: number;
  iptu?: number;
  status: "active" | "sold" | "rented" | "inactive";
  is_featured: boolean;
  is_luxury: boolean;
  amenities: string[];
  images: PropertyImage[];
  cover_image: string;
  meta_title?: string;
  meta_description?: string;
  created_at: string;
  updated_at: string;
  published_at?: string;
}

export interface PropertyImage {
  id: string;
  url: string;
  alt_text?: string;
  is_cover: boolean;
  sort_order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  avatar_url?: string;
  rating: number;
  is_active: boolean;
}

export interface Lead {
  id?: string;
  name: string;
  email?: string;
  phone: string;
  message?: string;
  property_id?: string;
  source: "website" | "whatsapp" | "instagram";
  status?: "new" | "contacted" | "qualified" | "closed";
}

export interface SearchFilters {
  transaction_type?: string;
  property_type?: string;
  neighborhood?: string;
  price_min?: number;
  price_max?: number;
  bedrooms?: number;
  code?: string;
}
