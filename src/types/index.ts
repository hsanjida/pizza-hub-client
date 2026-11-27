export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  image?: string;
  role: "customer" | "vendor" | "admin";
  isBlocked: boolean;
  businessName?: string;
  subscriptionPlan: "free" | "premium";
  subscriptionExpiresAt?: string;
  createdAt?: string;
}

export interface MenuItem {
  _id: string;
  vendorId: {
    _id: string;
    name: string;
    businessName?: string;
    subscriptionPlan?: string;
  };
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  status: "pending" | "approved" | "rejected" | "inactive";
  createdAt: string;
}

export interface Order {
  _id: string;
  itemId: {
    _id: string;
    itemName: string;
    price: number;
    images: string[];
    category?: string;
    description?: string;
  };
  vendorId: {
    _id: string;
    name: string;
    businessName?: string;
  };
  customerId: {
    _id: string;
    name: string;
    email?: string;
  };
  deliveryDate: string;
  deliveryAddress: string;
  message?: string;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: string;
}

export interface Transaction {
  _id: string;
  vendorId: {
    _id: string;
    name: string;
    email: string;
    businessName?: string;
  };
  plan: string;
  amount: number;
  currency: string;
  stripeSessionId: string;
  stripeSubscriptionId?: string;
  status: string;
  createdAt: string;
}

export interface Review {
  _id: string;
  itemId: string | MenuItem;
  customerId: {
    _id: string;
    name: string;
    image?: string;
  };
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface Favorite {
  _id: string;
  customerId: string;
  itemId: MenuItem;
  createdAt: string;
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}
