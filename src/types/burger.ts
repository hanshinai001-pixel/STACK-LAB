export type CategoryId = 'bun' | 'patty' | 'cheese' | 'topping' | 'sauce';

export interface Ingredient {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  kcal: number;
  protein: number;
  height: number; // in cm
  emoji: string;
  desc: string;
  topStyle?: string;
  bottomStyle?: string;
  layerClass?: string;
  renderType?: 'bun-top' | 'bun-bottom' | 'patty' | 'cheese' | 'topping' | 'sauce';
}

export interface BurgerStats {
  price: number;
  kcal: number;
  protein: number;
  height: number;
}

export interface CartItem {
  id: string;
  name: string;
  bunId?: string;
  layers?: string[];
  itemsSummary: string[];
  price: number;
  kcal: number;
  protein: number;
  height: number;
  type: 'custom_burger' | 'package_plan';
  createdAt: number;
}

export interface PresetRecipe {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  bunId: string;
  layers: string[];
  kcal: number;
  protein: number;
  price: number;
  tag: string;
  badgeColor: string;
}

export interface PricingPlan {
  id: string;
  badge: string;
  title: string;
  price: number;
  unit: string;
  kcal: number;
  pro: number;
  desc: string;
  features: string[];
  accent: string;
  btnText: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatarEmoji: string;
  roleTitle: string;
  createdAt: number;
}

export interface CommunityRecipe {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  bunId: string;
  layers: string[];
  kcal: number;
  protein: number;
  height: number;
  price: number;
  tag: string;
  badgeColor: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  authorEmoji: string;
  likesCount: number;
  isLikedByMe?: boolean;
  createdAt: number;
  isCustomUpload?: boolean;
}
