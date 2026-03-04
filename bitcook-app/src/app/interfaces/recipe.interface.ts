export interface Recipe {
    _id?: string;
    id?: number; // legacy support
    title: string;
    image?: string; // Legacy
    imageUrl?: string; // New mock data field
    description: string;
    fullDescription?: string; // Optional for details
    category: string;
    preparationTime?: number; // from backend
    cookingTime?: number; // from backend
    prepTime?: string; // formatted string for UI
    cookTime?: string; // formatted string for UI
    totalTime?: string; // formatted
    ingredients: string[];
    steps?: string[]; // new text array
    instructions?: any[]; // legacy object array
    link?: string;
    user?: string;
}
