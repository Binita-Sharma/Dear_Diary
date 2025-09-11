import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewDiaryComponent } from './view-diary.component';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('ViewDiaryComponent', () => {
  let component: ViewDiaryComponent;
  let fixture: ComponentFixture<ViewDiaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [ViewDiaryComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({})
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewDiaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have entries defined', () => {
    expect(component.entries.length).toBeGreaterThan(0);
  });

  it('should switch to detail view when viewEntry is called', () => {
    const entryId = 1;
    component.viewEntry(entryId);
    expect(component.viewMode).toEqual('detail');
    expect(component.selectedEntry).toBeDefined();
  });
});