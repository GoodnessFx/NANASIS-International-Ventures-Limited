export interface Product {
  id: string;
  name: string;
  price: number;
  category: "cookware" | "cutlery" | "storage" | "utensils" | "organization" | "appliances" | "bakeware";
  colors: string[];
  images: string[];
  description: string;
  stock: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isPreorder?: boolean;
}
