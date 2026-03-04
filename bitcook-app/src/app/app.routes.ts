import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Form } from './form/form';
import { RecipeDetails } from './recipe-details/recipe-details';
import { SendRecipe } from './send-recipe/send-recipe';
import { AdminComponent } from './admin/admin.component';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'recipe/:id', component: RecipeDetails },
    { path: 'form', component: Form }, // Now acts as Auth (Register/Login)
    { path: 'send-recipe', component: SendRecipe },
    { path: 'admin', component: AdminComponent },
    { path: '**', redirectTo: '' }
];
