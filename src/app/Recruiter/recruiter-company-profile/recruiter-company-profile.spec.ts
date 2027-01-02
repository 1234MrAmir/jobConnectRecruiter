import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterCompanyProfile } from './recruiter-company-profile';

describe('RecruiterCompanyProfile', () => {
  let component: RecruiterCompanyProfile;
  let fixture: ComponentFixture<RecruiterCompanyProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterCompanyProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterCompanyProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
