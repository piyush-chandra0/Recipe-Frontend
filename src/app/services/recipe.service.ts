import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { Recipe } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {

  constructor(private http:HttpClient) { }

  private apiUrl = environment.apiUrl;
  // private apiUrl = 'https://dummyjson.com/recipes';     //------ For Testing
  getAllRecipes(): Observable<any> {
    return this.http.get<any>(this.apiUrl)
      .pipe(
        catchError(this.handleError)
      );
  }
  searchRecipes(query: string): Observable<any> {
    const params = new HttpParams().set('q', query);
    
    return this.http.get<any>(`${this.apiUrl}/search`, { params })
      .pipe(
        catchError(this.handleError)
      );
  }

  getRecipeById(id: number | string): Observable<Recipe> { 
    return this.http.get<Recipe>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }    
    // Error logging for debugging
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }

}
