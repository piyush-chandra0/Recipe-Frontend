import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecipeListComponent } from './recipe-list.component';
import { RecipeService } from '../../services/recipe.service';
import { of, throwError } from 'rxjs';
import { Recipe } from '../../models/recipe.model';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('RecipeListComponent', () => {
  let component: RecipeListComponent;
  let fixture: ComponentFixture<RecipeListComponent>;
  let recipeServiceSpy: jasmine.SpyObj<RecipeService>;

  const mockRecipes: Recipe[] = [
    {
      id: 1,
      name: 'Salad',
      image: 'salad.jpg',
      cuisine: 'French',
      cookTimeMinutes: 10,
      tags: ['Healthy', 'Vegetarian'],
      rating: 5
    },
    {
      id: 2,
      name: 'Cake',
      image: 'cake.jpg',
      cuisine: 'Italian',
      cookTimeMinutes: 60,
      tags: ['Dessert'],
      rating: 4
    }
  ];

  beforeEach(async () => {
    recipeServiceSpy = jasmine.createSpyObj('RecipeService', ['getAllRecipes', 'searchRecipes']);

    await TestBed.configureTestingModule({
      declarations: [RecipeListComponent],
      providers: [
        { provide: RecipeService, useValue: recipeServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load all recipes on init', () => {
    recipeServiceSpy.getAllRecipes.and.returnValue(of(mockRecipes));
    component.ngOnInit();
    expect(component.isLoading).toBeFalse();
    expect(component.error).toBeNull();
    expect(component.displayedRecipes.length).toBeGreaterThan(0);
  });

  it('should handle error when loading recipes', () => {
    recipeServiceSpy.getAllRecipes.and.returnValue(throwError(() => new Error('fail')));
    component.loadAllRecipes();
    expect(component.isLoading).toBeFalse();
    expect(component.error).toContain('Failed to load recipes');
  });

  it('should search recipes', () => {
    recipeServiceSpy.searchRecipes.and.returnValue(of([mockRecipes[0]]));
    component.handleSearch('Salad');
    expect(component.isLoading).toBeFalse();
    expect(component.displayedRecipes.length).toBeGreaterThan(0);
  });

  it('should handle error on search', () => {
    recipeServiceSpy.searchRecipes.and.returnValue(throwError(() => new Error('fail')));
    component.handleSearch('Cake');
    expect(component.isLoading).toBeFalse();
    expect(component.error).toContain('Search failed');
  });

  it('should clear search and reload recipes', () => {
    recipeServiceSpy.getAllRecipes.and.returnValue(of(mockRecipes));
    component.onSearchCleared();
    expect(component.error).toBeNull();
    expect(component.displayedRecipes.length).toBeGreaterThan(0);
  });

  it('should update sort order', () => {
    component.sortOrder = 'desc';
    component.onSortChange();
    expect(component.sortOrder).toBe('desc');
  });

  it('should update tag filter', () => {
    component.tagFilter = 'Dessert';
    component.onTagFilterChange();
    expect(component.tagFilter).toBe('Dessert');
  });

  it('should clear filters', () => {
    component.tagFilter = 'Dessert';
    component.sortOrder = 'desc';
    component.clearFilters();
    expect(component.tagFilter).toBe('');
    expect(component.sortOrder).toBe('asc');
  });

  it('should process recipes with tag filter and sort', () => {
    const filtered = component['processRecipes'](mockRecipes, '', 'asc', 'Dessert');
    expect(filtered.length).toBe(1);
    expect(filtered[0].name).toBe('Cake');
  });
});