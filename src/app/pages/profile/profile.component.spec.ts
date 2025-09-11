import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileComponent } from './profile.component';
import { FormsModule } from '@angular/forms';

describe('ProfileComponent', () => {
  let component: ProfileComponent;
  let fixture: ComponentFixture<ProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [ProfileComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have user data', () => {
    expect(component.user).toBeDefined();
    expect(component.user.name).toBe('Jane Doe');
  });

  it('should toggle edit mode', () => {
    expect(component.editing).toBeFalse();
    component.toggleEdit();
    expect(component.editing).toBeTrue();
    component.toggleEdit();
    expect(component.editing).toBeFalse();
  });
});