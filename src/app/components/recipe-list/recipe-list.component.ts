import { Component } from '@angular/core';
import { Recipe } from '../../models/recipe.model';
import { BehaviorSubject, combineLatest, debounceTime, distinctUntilChanged, map, Subject, takeUntil } from 'rxjs';
import { RecipeService } from '../../services/recipe.service';

@Component({
  selector: 'app-recipe-list',
  standalone: false,
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css'
})
export class RecipeListComponent {
// Observable streams for reactive programming
  private allRecipes$ = new BehaviorSubject<Recipe[]>([]);
  private searchTerm$ = new BehaviorSubject<string>('');
  private sortOrder$ = new BehaviorSubject<'asc' | 'desc'>('asc');
  private tagFilter$ = new BehaviorSubject<string>('');
  private destroy$ = new Subject<void>();
  // Public properties for template
  displayedRecipes: Recipe[] = [];
  isLoading = false;
  error: string | null = null;
  errorJoke: string | null = null;
  sortOrder: 'asc' | 'desc' = 'asc';
  tagFilter = '';

  private readonly jokeMessages = [
    "Looks like our recipes ran away faster than a soufflé in a thunderstorm! 🌩️🍰",
    "Our recipes are playing hide and seek, and they're winning! 🙈👨‍🍳", 
    "The recipes went on vacation without telling us! They'll be back soon... we hope! 🏖️📖",
    "Even our error messages are hungry for recipes right now! 🤤📱",
    "Our recipe database is having a food coma. Give it a moment to digest! 😴🍕",
    "The recipes are social distancing from the server! 📡🍲",
    "Looks like the recipes escaped through the kitchen window! 🪟👨‍🍳",
    "Our recipes are busy arguing about whether pineapple belongs on pizza! 🍍🍕",
    "The recipe fairy took a coffee break. Please try again! ☕🧚‍♀️",
    "404: Recipes not found, but hunger definitely detected! 🔍🍽️"
  ];

  constructor(private recipeService: RecipeService) {}

  ngOnInit(): void {
    this.loadAllRecipes();
    this.setupFilteredRecipes();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  private setupFilteredRecipes(): void {
    // Combine filter streams for reactive results
    combineLatest([
      this.allRecipes$,
      this.searchTerm$.pipe(
        debounceTime(300),
        distinctUntilChanged()
      ),
      this.sortOrder$,
      this.tagFilter$.pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
    ]).pipe(
      map(([recipes, searchTerm, sortOrder, tagFilter]) => 
        this.processRecipes(recipes, searchTerm, sortOrder, tagFilter)
      ),
      takeUntil(this.destroy$)
    ).subscribe(filteredRecipes => {
      this.displayedRecipes = filteredRecipes;
    });
  }

  private processRecipes(
    recipes: Recipe[], 
    searchTerm: string, 
    sortOrder: 'asc' | 'desc', 
    tagFilter: string
  ): Recipe[] {
    let result = [...recipes];    // Apply tag filtering
    if (tagFilter.trim()) {
      result = result.filter(recipe =>
        recipe.tags?.some(tag =>
          tag.toLowerCase().includes(tagFilter.toLowerCase())
        ) || false
      );
    }    // Sort by cook time
    result.sort((a, b) => {
      const timeA = a.cookTimeMinutes || 0;
      const timeB = b.cookTimeMinutes || 0;
      return sortOrder === 'asc' ? timeA - timeB : timeB - timeA;
    });

    return result;
  }  loadAllRecipes(): void {
    this.isLoading = true;
    this.error = null;
    this.errorJoke = null;

    this.recipeService.getAllRecipes()
      .pipe(takeUntil(this.destroy$))
      .subscribe({        next: (response) => {
          const recipes = response?.recipes || response || [];
          this.allRecipes$.next(recipes);
          this.isLoading = false;
        },error: (error) => {
          this.error = 'Failed to load recipes. Please try again.';
          this.errorJoke = this.getRandomJoke();
          this.isLoading = false;
        }
      });
  }
  handleSearch(searchTerm: string): void {
    this.isLoading = true;
    this.error = null;
    this.errorJoke = null;

    if (!searchTerm?.trim()) {
      this.loadAllRecipes();
      return;
    }    this.recipeService.searchRecipes(searchTerm.trim())
      .pipe(takeUntil(this.destroy$))
      .subscribe({        next: (response) => {
          const recipes = response?.recipes || response || [];
          const recipeArray = Array.isArray(recipes) ? recipes : [recipes];
          this.allRecipes$.next(recipeArray);
          this.searchTerm$.next(searchTerm);
          this.isLoading = false;
        },error: (error) => {
          this.error = 'Search failed. Please try again.';
          this.errorJoke = this.getRandomJoke();
          this.isLoading = false;
        }
      });
  }

  onSearchCleared(): void {
    this.searchTerm$.next('');
    this.loadAllRecipes();
  }

  onSortChange(): void {
    this.sortOrder$.next(this.sortOrder);
  }
  onTagFilterChange(): void {
    this.tagFilter$.next(this.tagFilter);
  }  onRecipeSelected(recipe: Recipe): void {
    // Handle recipe selection from dropdown
  }
  clearFilters(): void {
    this.tagFilter = '';
    this.sortOrder = 'asc';
    this.tagFilter$.next('');
    this.sortOrder$.next('asc');
  }

  private getRandomJoke(): string {
    const randomIndex = Math.floor(Math.random() * this.jokeMessages.length);
    return this.jokeMessages[randomIndex];
  }

  retryLoadRecipes(): void {
    this.error = null;
    this.errorJoke = null;
    this.loadAllRecipes();
  }
}
