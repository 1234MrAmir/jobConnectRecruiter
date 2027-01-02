import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataNotAvailable } from './data-not-available';

describe('DataNotAvailable', () => {
  let component: DataNotAvailable;
  let fixture: ComponentFixture<DataNotAvailable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataNotAvailable],
    }).compileComponents();

    fixture = TestBed.createComponent(DataNotAvailable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
