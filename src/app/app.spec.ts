import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the dashboard at the root route', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Dashboard');
    const values = Array.from(compiled.querySelectorAll('.stat__value'), (value) =>
      value.textContent?.trim(),
    );
    const changes = Array.from(compiled.querySelectorAll('.stat__change'), (change) =>
      change.textContent?.trim(),
    );
    expect(values).toEqual(['40,689', '10,293', '$89,000', '2,040']);
    expect(changes).toEqual(['+8.5%', '+1.3%', '-4.3%', '+1.8%']);
  });
});
