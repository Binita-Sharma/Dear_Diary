import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WriteDiaryComponent } from './write-diary.component';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';

describe('WriteDiaryComponent', () => {
  let component: WriteDiaryComponent;
  let fixture: ComponentFixture<WriteDiaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, FormsModule],
      declarations: [WriteDiaryComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(WriteDiaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default mood set to neutral', () => {
    expect(component.entry.mood).toEqual('neutral');
  });

  it('should have moods defined', () => {
    expect(component.moods.length).toBeGreaterThan(0);
  });
});