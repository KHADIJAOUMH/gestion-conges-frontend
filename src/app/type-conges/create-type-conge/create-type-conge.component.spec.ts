import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTypeCongeComponent } from './create-type-conge.component';

describe('CreateTypeCongeComponent', () => {
  let component: CreateTypeCongeComponent;
  let fixture: ComponentFixture<CreateTypeCongeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTypeCongeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateTypeCongeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
