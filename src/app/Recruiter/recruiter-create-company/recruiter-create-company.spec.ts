import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterCreateCompany } from './recruiter-create-company';

describe('RecruiterCreateCompany', () => {
  let component: RecruiterCreateCompany;
  let fixture: ComponentFixture<RecruiterCreateCompany>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterCreateCompany],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterCreateCompany);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
