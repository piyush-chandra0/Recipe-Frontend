import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecipeDetailsComponent } from './components/recipe-details/recipe-details.component';

const routes: Routes = [{ 
    path: '', 
    redirectTo: '/recipes', 
    pathMatch: 'full' 
  },
  { 
    path: 'recipes', 
    loadChildren: () => import('./components/recipe-list/recipe-list.module').then(m => m.RecipeListModule)
  },
  {
    path: 'recipe/:id',
    component: RecipeDetailsComponent
  },
  { 
    path: '**', 
    redirectTo: '/recipes' 
  }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
