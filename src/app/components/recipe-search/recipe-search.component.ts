import { Component, EventEmitter, Output, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject, takeUntil } from 'rxjs';
import { Recipe } from '../../models/recipe.model';
import { RecipeService } from '../../services/recipe.service';

@Component({
  selector: 'app-recipe-search',
  standalone: false,
  templateUrl: './recipe-search.component.html',
  styleUrl: './recipe-search.component.css'
})
export class RecipeSearchComponent implements OnInit, OnDestroy {

  searchText: string = '';
  showDropdown: boolean = false;
  dropdownResults: Recipe[] = [];
  isLoadingDropdown: boolean = false;
  dropdownError: string | null = null;
  private preventBlur: boolean = false;
  
  private readonly dropdownJokes = [
    "Our search suggestions got stage fright! 🎭🔍",
    "The search fairy is taking a coffee break! ☕🔮",
    "Search suggestions are hiding behind the keyboard! ⌨️👻",
    "Even our autocomplete needs a GPS right now! 🗺️📍",
    "The search results went to find themselves! 🧘‍♀️🔍"
  ];
  
  @Output() search = new EventEmitter<string>();
  @Output() searchCleared = new EventEmitter<void>();
  @Output() recipeSelected = new EventEmitter<Recipe>();
  
  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();
  constructor(private recipeService: RecipeService, private router: Router) {
    // Debounced search setup
    this.searchSubject.pipe(      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(searchTerm => {
      if (searchTerm.length >= 3) {
        this.performDropdownSearch(searchTerm);
      } else {
        this.hideDropdown();
        if (searchTerm.length === 0) {
          this.search.emit('');
        }
      }
    });
  }
  ngOnInit(): void {
  }

  onSearch(): void {
    const trimmedText = this.searchText.trim();
    if (trimmedText.length >= 3) {
      this.search.emit(trimmedText);
      this.hideDropdown();
    } else if (trimmedText.length === 0) {
      this.search.emit('');
      this.searchCleared.emit();
      this.hideDropdown();
    }
  }

  onTyping(): void {
    const trimmedText = this.searchText.trim();
    this.searchSubject.next(trimmedText);
    
    if (trimmedText.length === 0) {
      this.searchCleared.emit();
      this.hideDropdown();
    }
  }

  performDropdownSearch(query: string): void {
    this.isLoadingDropdown = true;
    this.dropdownError = null;
    
    this.recipeService.searchRecipes(query)
      .pipe(takeUntil(this.destroy$))
      .subscribe({        next: (response: any) => {
          // Handle API response format
          if (response && response.recipes) {
            this.dropdownResults = response.recipes.slice(0, 8);
          } else if (Array.isArray(response)) {
            this.dropdownResults = response.slice(0, 8);
          } else {
            this.dropdownResults = [];
          }
          this.showDropdown = this.dropdownResults.length > 0 || query.trim().length >= 3;
          this.isLoadingDropdown = false;
        },
        error: (error) => {
          const randomJoke = this.dropdownJokes[Math.floor(Math.random() * this.dropdownJokes.length)];
          this.dropdownError = `Failed to load suggestions. ${randomJoke}`;
          this.dropdownResults = [];
          this.showDropdown = false;
          this.isLoadingDropdown = false;
        }
      });
  }
  selectRecipe(recipe: Recipe): void {
    this.searchText = recipe.name;
    this.hideDropdown();
    this.recipeSelected.emit(recipe);
    this.search.emit(recipe.name);
    
    this.router.navigate(['/recipe', recipe.id]);
  }

  hideDropdown(): void {
    this.showDropdown = false;
    this.dropdownResults = [];
    this.isLoadingDropdown = false;
    this.dropdownError = null;
  }

  onInputFocus(): void {
    if (this.searchText.trim().length >= 3 && this.dropdownResults.length > 0) {
      this.showDropdown = true;
    }
  }
  onInputBlur(): void {
    if (!this.preventBlur) {
      setTimeout(() => {
        this.hideDropdown();
      }, 200);
    }
    this.preventBlur = false;
  }
  onDropdownMouseDown(): void {
    this.preventBlur = true;
  }

  clearSearch(): void {
    this.searchText = '';
    this.hideDropdown();
    this.search.emit('');
    this.searchCleared.emit();
  }

  trackByRecipeId(index: number, recipe: Recipe): number {
    return recipe.id;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
