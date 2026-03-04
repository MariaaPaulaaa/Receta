import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Recipe } from '../interfaces/recipe.interface';

@Injectable({
    providedIn: 'root'
})
export class RecipeService {
    private apiUrl = 'http://localhost:3000/api/recipes';

    // Fallback Mock Data
    private mockRecipes: Recipe[] = [
        {
            _id: '1',
            title: 'Simple Poutine',
            imageUrl: 'assets/poutine.jpg',
            image: 'assets/poutine.jpg',
            description: 'A beloved Canadian comfort dish made with a hearty mix of crispy golden fries, fresh squeaky cheese curds, and rich, hot brown gravy poured generously on top.',
            category: 'Fast Food',
            link: '/recipe/1',
            fullDescription: 'It’s simple to prepare, yet it delivers an incredible balance of flavors and textures—the crunch of the fries, the creaminess of the melted curds, and the warmth of the savory gravy blending together perfectly. Every bite feels indulgent, cozy, and completely irresistible, making it a favorite whether enjoyed late at night, at a diner, or during a snowy winter day.',
            prepTime: '10–15 minutes (washing, cutting, and prepping fries and ingredients)',
            cookTime: '25–30 minutes (frying or baking fries and heating the gravy)',
            totalTime: '40–45 minutes',
            ingredients: ['4 medium potatoes, cut into fries (or frozen fries)', '1 cup fresh cheese curds (white cheddar is classic)', '1 ½ cups brown gravy (homemade or store-bought)', 'Salt, to taste', 'Oil, for frying or baking'],
            steps: [
                'Prepare the fries: If using fresh potatoes, cut them into fries and soak in cold water for 30 minutes to remove excess starch. Drain and pat dry.',
                'Cook the fries: Deep-fry method: Fry in hot oil (about 350°F / 175°C) until golden and crispy, about 4–5 minutes per batch. Baking or air-frying: Bake at 425°F (220°C) for 25–30 minutes, flipping halfway through, until golden and crisp.',
                'Warm the gravy: Heat your brown gravy in a small saucepan until hot and smooth.',
                'Assemble the poutine: Place a layer of hot fries on a plate or in a bowl. Scatter the cheese curds evenly over the fries. Pour the hot gravy over the top so the curds begin to soften and melt slightly.',
                'Serve immediately: Enjoy while it’s hot, gooey, and delicious!'
            ]
        },
        {
            _id: '2',
            title: 'Ajiaco',
            imageUrl: 'assets/ajiaco.jpg',
            image: 'assets/ajiaco.jpg',
            description: 'A traditional Colombian potato and chicken soup.',
            category: 'Homemade',
            link: '/recipe/2',
            fullDescription: 'Ajiaco is a delicious and comforting Colombian soup made with chicken, potatoes, corn, and a touch of herbs like guasca. It’s hearty, flavorful, and surprisingly easy to make — perfect for a cozy meal that tastes like home. With simple ingredients and a rich, creamy broth, Ajiaco is a dish that warms both the body and soul.',
            prepTime: '15–20 minutes',
            cookTime: '1 hour–1 hour 15 minutes',
            totalTime: 'About 1 hour 30 minutes',
            ingredients: ['2 large chicken breasts (bone-in for more flavor)', '12 cups water or chicken broth', '3 medium russet or sabanera potatoes (for thickness), 3 medium red potatoes (for texture), 3 small creole or yellow potatoes (for color and flavor)', '2–3 ears of corn, cut into halves or thirds', '2 cloves garlic, minced', '1 medium onion, chopped', '1 bunch guasca (Colombian herb; substitute with oregano if unavailable)', 'Cilantro, capers, avocado slices, and heavy cream for serving', 'Salt and pepper to taste'],
            steps: [
                'Prepare the base: In a large pot, combine the chicken, water (or broth), onion, garlic, salt, and pepper. Bring to a boil over medium-high heat.',
                'Simmer the chicken: Reduce the heat to medium and cook for about 30 minutes, until the chicken is tender and cooked through.',
                'Remove and shred the chicken: Take out the chicken breasts, set them aside to cool slightly, then shred the meat into bite-sized pieces.',
                'Add the potatoes and corn: Add all the potatoes and corn pieces to the pot. Continue cooking for 30–40 minutes, until the potatoes begin to break down. The russet potatoes will naturally thicken the soup.',
                'Add guasca: Stir in the guasca (or oregano) and let the soup simmer another 10 minutes so the flavors blend.'
            ]
        },
        {
            _id: '3',
            title: 'Buñuelos',
            imageUrl: 'assets/bunuelos.jpg',
            image: 'assets/bunuelos.jpg',
            description: 'Colombian Buñuelos are golden, crispy-on-the-outside and soft-on-the-inside cheese fritters.',
            category: 'Homemade',
            link: '/recipe/3',
            fullDescription: 'A classic treat that’s both delicious and easy to make. With a perfect balance of salty and sweet flavors, they’re the ultimate comfort snack to enjoy fresh and warm with a cup of hot chocolate or coffee.',
            prepTime: '10–20 minutes',
            cookTime: '15 minutes',
            totalTime: '30–35 minutes',
            ingredients: ['1 cup grated queso fresco or queso costeño (or feta/queso blanco as substitutes)', '2 tbsp milk (add more if needed for texture)', '½ cup cornstarch', '1 egg', 'Oil for frying (vegetable or canola)'],
            steps: [
                'Mix dry ingredients: In a large bowl, combine cassava starch, cornstarch, sugar, and baking powder.',
                'Incorporate wet ingredients: Add the egg and milk gradually. Mix with your hands until you get a smooth, soft dough that doesn’t stick to your fingers. (Add a little more milk if too dry.)',
                'Shape the dough: Form small balls about 1 to 1½ inches in diameter — they should be smooth and even to fry evenly.',
                'Heat the oil: Heat oil in a deep pot over medium heat (about 325°F / 160°C). Test with a small piece of dough — it should sink, then rise slowly with bubbles.',
                'Fry the buñuelos: Gently drop the dough balls into the oil (don’t overcrowd). Fry until they’re golden brown and puffed up, about 5–7 minutes, turning occasionally for even color.'
            ]
        },
        {
            _id: '4',
            title: 'Patacones',
            imageUrl: 'assets/patacones.jpg',
            image: 'assets/patacones.jpg',
            description: 'Colombian patacones are a crispy, golden delight—crunchy on the outside and tender inside.',
            category: 'Homemade',
            link: '/recipe/4',
            fullDescription: 'Bursting with a rich, savory flavor that perfectly captures the essence of Caribbean and Latin comfort food. They’re irresistibly satisfying, simple to prepare, and pair beautifully with almost any dish or dip, making them a beloved favorite at any table.',
            prepTime: '10 minutes',
            cookTime: '10 minutes',
            totalTime: '20 minutes',
            ingredients: ['Green (unripe) plantains', 'Oil for frying (vegetable or canola oil work well)', 'Salt (to taste)'],
            steps: [
                'Peel and slice the plantains into thick rounds.',
                'Fry the slices in hot oil until they’re soft and lightly golden—don’t let them get too brown yet.',
                'Remove and flatten each piece gently with a glass or a tostonera (a wooden press) until thin.',
                'Fry again until crispy and golden on both sides.',
                'Drain on paper towels and season immediately with salt.'
            ]
        },
        {
            _id: '5',
            title: 'Empanadas',
            imageUrl: 'assets/empanadas.jpg',
            image: 'assets/empanadas.jpg',
            description: 'Colombian empanadas are golden, crispy pockets bursting with savory flavor and a satisfying crunch.',
            category: 'Homemade',
            link: '/recipe/5',
            fullDescription: 'Their warm, seasoned filling makes every bite comforting and irresistible—perfect as a snack, appetizer, or meal on the go.',
            prepTime: '45 minutes',
            cookTime: '25 minutes',
            totalTime: 'About an hour or more',
            ingredients: ['Cornmeal (masarepa)', 'Water', 'Salt', 'Oil for frying', 'Filling of choice (commonly beef, chicken, or potatoes with seasoning)'],
            steps: [
                'Prepare the dough using cornmeal and water until smooth.',
                'Cook the filling (typically with meat, potatoes, and spices) until flavorful.',
                'Assemble by placing a bit of filling inside small rounds of dough and sealing them.',
                'Fry until golden and crispy on both sides.',
                'Drain and serve hot with ají (a Colombian spicy sauce).'
            ]
        },
        {
            _id: '6',
            title: 'Mojarra',
            imageUrl: 'assets/mojarra.jpg',
            image: 'assets/mojarra.jpg',
            description: 'Mojarra frita is a beloved Colombian coastal dish—crispy on the outside, tender and juicy inside.',
            category: 'Homemade',
            link: '/recipe/6',
            fullDescription: 'It’s full of fresh, savory flavor and pairs beautifully with rice, patacones, and a squeeze of lime for a true taste of the tropics.',
            prepTime: '20 minutes',
            cookTime: '20-40 minutes',
            totalTime: 'About an hour or more',
            ingredients: ['Whole mojarra fish (cleaned)', 'Salt and seasonings (to taste)', 'Oil for frying', 'Lime wedges (optional for serving)'],
            steps: [
                'Clean and season the whole mojarra fish well.',
                'Heat oil in a deep pan until hot.',
                'Fry the fish on both sides until golden and crispy.',
                'Drain on paper towels to remove excess oil.',
                'Serve hot with lime wedges and traditional sides like rice, salad, and patacones.'
            ]
        }
    ];

    // Pending Mock Data (In-Memory for Demo)
    private pendingMockRecipes: Recipe[] = [];

    constructor(private http: HttpClient) { }

    getRecipes(category?: string): Observable<any[]> {
        // FORCE OFFLINE MODE
        let filtered = this.mockRecipes;
        if (category && category !== 'All') {
            if (category === 'Fast Food' || category === 'Comidas Rapidas') {
                filtered = this.mockRecipes.filter(r => r.category === 'Fast Food');
            } else {
                filtered = this.mockRecipes.filter(r => r.category === 'Homemade' || r.category === 'Caseros');
            }
        }
        return of(filtered);
    }

    getRecipeById(id: string): Observable<any> {
        const recipe = this.mockRecipes.find(r => r._id === id || r.id == Number(id));
        return of(recipe || {});
    }

    submitRecipe(recipe: any): Observable<any> {
        // Add to pending list for Admin Demo
        const newId = (this.mockRecipes.length + this.pendingMockRecipes.length + 100).toString();
        const newRecipe = { ...recipe, _id: newId, image: 'assets/hero-image.png' }; // Default image for demo
        this.pendingMockRecipes.push(newRecipe);

        console.log('Recipe Submitted to Pending (Memory)', newRecipe);
        return of({ message: "Recipe submitted! It is now Pending Approval.", recipe: newRecipe });
    }

    getPendingRecipes(): Observable<any[]> {
        return of(this.pendingMockRecipes);
    }

    approveRecipe(id: string): Observable<any> {
        const index = this.pendingMockRecipes.findIndex(r => r._id === id);
        if (index !== -1) {
            const recipe = this.pendingMockRecipes[index];
            this.pendingMockRecipes.splice(index, 1); // Remove from pending
            this.mockRecipes.push(recipe); // Add to public
            console.log('Recipe Approved (Memory)', recipe);
        }
        return of({});
    }
}
