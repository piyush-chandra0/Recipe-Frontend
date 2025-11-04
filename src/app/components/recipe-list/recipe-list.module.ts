import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RecipeListRoutingModule } from './recipe-list-routing.module';
import { RouterModule, Routes } from '@angular/router';
import { RecipeListComponent } from './recipe-list.component';
import { RecipeCardComponent } from '../recipe-card/recipe-card.component';
import { RecipeSearchComponent } from '../recipe-search/recipe-search.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
  { path: '', component: RecipeListComponent }
];

@NgModule({
  declarations: [RecipeListComponent,
    RecipeCardComponent,
    RecipeSearchComponent
  ],
  imports: [
    CommonModule,
    RecipeListRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class RecipeListModule { }
