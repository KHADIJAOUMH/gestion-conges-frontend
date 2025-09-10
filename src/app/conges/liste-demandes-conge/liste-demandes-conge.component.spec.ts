import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDemandesCongeComponent } from './liste-demandes-conge.component';

describe('ListeDemandesCongeComponent', () => {
  let component: ListeDemandesCongeComponent;
  let fixture: ComponentFixture<ListeDemandesCongeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDemandesCongeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListeDemandesCongeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
