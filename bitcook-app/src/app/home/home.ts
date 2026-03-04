import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // For structural directives
import { FormsModule } from '@angular/forms'; // For ngModel
import { RecipeCard } from '../recipe-card/recipe-card';
import { Recipe } from '../interfaces/recipe.interface';
import { RecipeService } from '../services/recipe.service';

@Component({
  selector: 'app-home',
  standalone: true, // explicit standalone
  imports: [CommonModule, FormsModule, RecipeCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  recipes: Recipe[] = [];
  filteredRecipes: Recipe[] = [];
  searchTerm: string = '';
  activeCategory: string = 'All';

  constructor(private recipeService: RecipeService) { }

  ngOnInit(): void {
    this.loadRecipes();
  }

  loadRecipes(category: string = 'All') {
    this.recipeService.getRecipes(category).subscribe({
      next: (data) => {
        this.recipes = data.map((r: any) => ({
          ...r,
          image: r.imageUrl || 'assets/default-recipe.png', // Fallback
          link: `/recipe/${r._id}`
        }));
        this.filterRecipes(); // Apply search term if any
      },
      error: (err) => console.error('Error loading recipes', err)
    });
  }

  filterByCategory(category: string) {
    this.activeCategory = category;
    this.loadRecipes(category);
  }

  filterRecipes(): void {
    if (!this.searchTerm) {
      this.filteredRecipes = this.recipes;
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredRecipes = this.recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(term) ||
        (recipe.description && recipe.description.toLowerCase().includes(term)) ||
        recipe.category.toLowerCase().includes(term)
      );
    }
  }
}
