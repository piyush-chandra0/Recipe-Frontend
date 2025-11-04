import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Recipe } from '../../models/recipe.model';
import { RecipeService } from '../../services/recipe.service';

@Component({
  selector: 'app-recipe-details',
  standalone: false,
  templateUrl: './recipe-details.component.html',
  styleUrl: './recipe-details.component.css'
})
export class RecipeDetailsComponent implements OnInit, OnDestroy {
  recipe: Recipe | null = null;
  isLoading = true;
  error: string | null = null;
  errorJoke: string | null = null;
  private currentRecipeId: string | number | null = null;
  
  private destroy$ = new Subject<void>();

  private readonly jokeMessages = [
    "This recipe is more mysterious than the secret sauce! 🤫🍔",
    "The recipe vanished like cookies from a cookie jar! 🍪👻", 
    "Looks like this recipe went on a culinary adventure without us! 🗺️👨‍🍳",
    "Even Gordon Ramsay couldn't find this recipe! 👨‍🍳😤",
    "This recipe is playing hide and seek with the database! 🕵️‍♀️📖",
    "The recipe ingredients are having a union meeting! 🥕✊",
    "404: Recipe not found, but our appetite for debugging is! 🔍🍽️",
    "This recipe escaped faster than milk boiling over! 🥛💨",
    "The recipe is currently in the digital kitchen getting a makeover! 💄👩‍🍳",
    "Our recipe fairy forgot to save this one! 🧚‍♀️💾"
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService
  ) {}
  ngOnInit(): void {
    this.route.params.pipe(
      takeUntil(this.destroy$)
    ).subscribe(params => {
      const id = params['id'];
      if (id) {
        this.currentRecipeId = id;
        this.loadRecipe(id);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadRecipe(id: string | number): void {
    this.isLoading = true;
    this.error = null;
    this.errorJoke = null;
    
    this.recipeService.getRecipeById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (recipe) => {
          this.recipe = recipe;
          this.isLoading = false;
        },        error: (error) => {
          this.error = 'Failed to load recipe details. Please try again.';
          this.errorJoke = this.getRandomJoke();
          this.isLoading = false;
        }
      });
  }

  goBack(): void {
    this.router.navigate(['/recipes']);
  }

  getStarArray(): number[] {
    return [1, 2, 3, 4, 5];
  }

  getTagsDisplay(): string {
    return this.recipe?.tags?.join(', ') || 'No tags';
  }
  getMealTypesDisplay(): string {
    return this.recipe?.mealType?.join(', ') || 'Not specified';
  }
  retryLoadRecipe(): void {
    this.error = null;
    this.errorJoke = null;
    if (this.currentRecipeId) {
      this.loadRecipe(this.currentRecipeId);
    }
  }

  private getRandomJoke(): string {
    const randomIndex = Math.floor(Math.random() * this.jokeMessages.length);
    return this.jokeMessages[randomIndex];
  }
}
