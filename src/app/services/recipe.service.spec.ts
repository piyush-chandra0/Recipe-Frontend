import { TestBed } from '@angular/core/testing';
import { RecipeService } from './recipe.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Recipe } from '../models/recipe.model';
import { environment } from '../environments/environment';

describe('RecipeService', () => {
  let service: RecipeService;
  let httpMock: HttpTestingController;

  const mockRecipes: Recipe[] = [
    { id:1, name: 'Salad', image: 'salad.jpg', cuisine: 'French', cookTimeMinutes: 10, tags: ['Healthy'], rating: 5 }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [RecipeService]
    });
    service = TestBed.inject(RecipeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all recipes', () => {
    service.getAllRecipes().subscribe(recipes => {
      expect(recipes).toEqual(mockRecipes);
    });
    const req = httpMock.expectOne(environment.apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockRecipes);
  });

  it('should search recipes', () => {
    service.searchRecipes('Salad').subscribe(recipes => {
      expect(recipes).toEqual(mockRecipes);
    });
    const req = httpMock.expectOne(`${environment.apiUrl}/search?q=Salad`);
    expect(req.request.method).toBe('GET');
    req.flush(mockRecipes);
  });

  it('should fetch recipe by id', () => {
    service.getRecipeById(1).subscribe(recipe => {
      expect(recipe).toEqual(mockRecipes[0]);
    });
    const req = httpMock.expectOne(`${environment.apiUrl}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockRecipes[0]);
  });

  it('should handle error response', () => {
    service.getAllRecipes().subscribe({
      next: () => fail('should have failed with error'),
      error: (error) => {
        expect(error.message).toContain('Error Code: 500');
      }
    });
    const req = httpMock.expectOne(environment.apiUrl);
    req.flush('Server error', { status: 500, statusText: 'Server Error' });
  });
});