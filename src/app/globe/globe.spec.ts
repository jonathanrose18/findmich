import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlobeComponent } from './globe';

describe('GlobeComponent', () => {
  let component: GlobeComponent;
  let fixture: ComponentFixture<GlobeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlobeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GlobeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show generic aria-label when no location is set', () => {
    fixture.detectChanges();
    const canvas = fixture.nativeElement.querySelector('canvas') as HTMLCanvasElement;
    expect(canvas.getAttribute('aria-label')).toBe('Interaktiver Globus');
  });
});
