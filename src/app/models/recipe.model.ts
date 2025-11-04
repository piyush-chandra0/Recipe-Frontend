export interface Recipe {
    id: number;
    name: string;
    cuisine: string;
    tags: string[];
    cookTimeMinutes: number;
    image: string;
    rating: number;
    // Extended properties
    ingredients?: string[];
    instructions?: string[];
    prepTimeMinutes?: number;
    servings?: number;
    difficulty?: string;
    caloriesPerServing?: number;
    userId?: number;
    reviewCount?: number;
    mealType?: string[];
}