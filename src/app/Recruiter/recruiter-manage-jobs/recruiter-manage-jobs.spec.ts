import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterManageJobs } from './recruiter-manage-jobs';

describe('RecruiterManageJobs', () => {
  let component: RecruiterManageJobs;
  let fixture: ComponentFixture<RecruiterManageJobs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterManageJobs],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterManageJobs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
