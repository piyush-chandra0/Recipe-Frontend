import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecipeSearchComponent } from './recipe-search.component';
import { FormsModule } from '@angular/forms';

describe('RecipeSearchComponent', () => {
  let component: RecipeSearchComponent;
  let fixture: ComponentFixture<RecipeSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecipeSearchComponent],
      imports: [FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit search event for valid search', (done) => {
    component.searchText = 'Cake';
    component.search.subscribe((term: string) => {
      expect(term).toBe('Cake');
      done();
    });
    component.onSearch();
  });

  it('should emit searchCleared event when cleared', (done) => {
    component.searchText = '';
    component.searchCleared.subscribe(() => {
      done();
    });
    component.onSearch();
  });

  it('should emit searchCleared event on typing empty', (done) => {
    component.searchText = '';
    component.searchCleared.subscribe(() => {
      done();
    });
    component.onTyping();
  });

  it('should clear searchText and emit events on clearSearch', (done) => {
    component.searchText = 'Test';
    let searchEmitted = false;
    let clearedEmitted = false;

    component.search.subscribe((term: string) => {
      expect(term).toBe('');
      searchEmitted = true;
      if (searchEmitted && clearedEmitted) done();
    });

    component.searchCleared.subscribe(() => {
      clearedEmitted = true;
      if (searchEmitted && clearedEmitted) done();
    });

    component.clearSearch();
    expect(component.searchText).toBe('');
  });
});