import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecipeService } from '../services/recipe.service';
import { Recipe } from '../interfaces/recipe.interface';

@Component({
    selector: 'app-admin',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="admin-container">
      <h2>Admin Dashboard - Pending Recipes</h2>
      <p *ngIf="pendingRecipes.length === 0">No pending recipes to approve.</p>
      
      <div *ngFor="let recipe of pendingRecipes" class="pending-card">
        <h3>{{ recipe.title }}</h3>
        <p>{{ recipe.description }}</p>
        <button (click)="approve(recipe)" class="btn-green">Approve</button>
      </div>
    </div>
  `,
    styles: [`
    .admin-container { padding: 40px; }
    .pending-card { 
      border: 1px solid #ddd; 
      padding: 20px; 
      margin-bottom: 20px; 
      border-radius: 8px;
      background: white;
    }
    .btn-green {
        background-color: #556b2f; color: white; border: none; padding: 10px 20px;
        border-radius: 5px; cursor: pointer; font-weight: bold;
    }
  `]
})
export class AdminComponent implements OnInit {
    pendingRecipes: Recipe[] = [];

    constructor(private recipeService: RecipeService) { }

    ngOnInit() {
        this.loadPending();
    }

    loadPending() {
        this.recipeService.getPendingRecipes().subscribe(data => {
            this.pendingRecipes = data;
        });
    }

    approve(recipe: Recipe) {
        if (recipe._id) {
            this.recipeService.approveRecipe(recipe._id).subscribe(() => {
                alert(`Recipe "${recipe.title}" approved! It is now live.`);
                this.loadPending();
            });
        }
    }
}
