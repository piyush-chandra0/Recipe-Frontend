import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe-card',
  standalone: false,
  templateUrl: './recipe-card.component.html',
  styleUrl: './recipe-card.component.css'
})
export class RecipeCardComponent {
 @Input({ required: true }) recipe!: Recipe;

  constructor(private router: Router) {}
  ngOnInit(): void {
    if (!this.recipe.name || !this.recipe.image) {
      // Recipe validation - missing required fields
    }
  }
  onCardClick(): void {
    this.router.navigate(['/recipe', this.recipe.id]);
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onCardClick();
    }
  }

  getStarArray(): number[] {
    return [1, 2, 3, 4, 5];
  }

  getTagsDisplay(): string {
    return this.recipe.tags?.join(', ') || 'No tags';
  }
}
