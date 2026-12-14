export interface User { id: number; username: string; email?: string; firstName?: string; lastName?: string; image?: string; accessToken?: string; refreshToken?: string }
export interface Recipe {
  id: number; name: string; ingredients: string[]; instructions: string[]; prepTimeMinutes: number;
  cookTimeMinutes: number; servings: number; difficulty: string; cuisine: string; caloriesPerServing: number;
  rating: number; reviewCount: number; image: string; mealType?: string[]
}
export interface RecipesResponse { recipes: Recipe[]; total: number; skip: number; limit: number }
export interface AuthContextValue { user: User | null; isAuthenticated: boolean; login: (username: string, password: string) => Promise<void>; logout: () => void; loading: boolean }