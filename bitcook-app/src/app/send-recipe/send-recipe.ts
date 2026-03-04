import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { RecipeService } from '../services/recipe.service';

@Component({
    selector: 'app-send-recipe',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './send-recipe.html',
    styleUrl: './send-recipe.css',
})
export class SendRecipe {
    recipeForm: FormGroup;
    submitted = false;
    successMessage = '';
    errorMessage = '';

    categories = ['Homemade', 'Fast Food', 'Dessert', 'Other'];

    constructor(private fb: FormBuilder, private recipeService: RecipeService, private router: Router) {
        this.recipeForm = this.fb.group({
            title: ['', Validators.required],
            description: ['', Validators.required],
            ingredients: this.fb.array([this.fb.control('', Validators.required)]),
            steps: this.fb.array([this.fb.control('', Validators.required)]),
            category: ['Other'],
            imageUrl: ['']
        });
    }

    get ingredients() {
        return this.recipeForm.get('ingredients') as FormArray;
    }

    get steps() {
        return this.recipeForm.get('steps') as FormArray;
    }

    addIngredient() {
        this.ingredients.push(this.fb.control('', Validators.required));
    }

    removeIngredient(index: number) {
        this.ingredients.removeAt(index);
    }

    addStep() {
        this.steps.push(this.fb.control('', Validators.required));
    }

    removeStep(index: number) {
        this.steps.removeAt(index);
    }

    onSubmit() {
        this.submitted = true;
        if (this.recipeForm.invalid) return;

        this.recipeService.submitRecipe(this.recipeForm.value).subscribe({
            next: (res) => {
                this.successMessage = 'Recipe submitted successfully! It will be reviewed by admin.';
                this.recipeForm.reset();
                this.ingredients.clear();
                this.steps.clear();
                this.addIngredient();
                this.addStep();
                this.submitted = false;
                setTimeout(() => this.router.navigate(['/']), 3000);
            },
            error: (err) => {
                this.errorMessage = err.message || 'Error submitting recipe';
            }
        });
    }
}
