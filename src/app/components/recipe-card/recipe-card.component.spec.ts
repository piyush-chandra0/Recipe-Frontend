import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipeCardComponent } from './recipe-card.component';
import { Recipe } from '../../models/recipe.model';

describe('RecipeCardComponent', () => {
  let component: RecipeCardComponent;
  let fixture: ComponentFixture<RecipeCardComponent>;

  const mockRecipe: Recipe = {
    id: 1,
    name: 'Test Recipe',
    image: 'test.jpg',
    cuisine: 'Italian',
    cookTimeMinutes: 30,
    tags: ['Easy', 'Dinner'],
    rating: 4
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecipeCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipeCardComponent);
    component = fixture.componentInstance;
    component.recipe = mockRecipe;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have recipe input', () => {
    expect(component.recipe).toEqual(mockRecipe);
  });

  it('getStarArray should return array of 5 numbers', () => {
    expect(component.getStarArray()).toEqual([1, 2, 3, 4, 5]);
  });

  it('getTagsDisplay should return joined tags', () => {
    expect(component.getTagsDisplay()).toBe('Easy, Dinner');
  });

  it('getTagsDisplay should return "No tags" if tags are missing', () => {
    component.recipe.tags = [];
    expect(component.getTagsDisplay()).toBe('No tags');
  });
});
