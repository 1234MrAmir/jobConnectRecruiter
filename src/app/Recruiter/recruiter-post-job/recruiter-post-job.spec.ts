import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterPostJob } from './recruiter-post-job';

describe('RecruiterPostJob', () => {
  let component: RecruiterPostJob;
  let fixture: ComponentFixture<RecruiterPostJob>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterPostJob],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterPostJob);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
