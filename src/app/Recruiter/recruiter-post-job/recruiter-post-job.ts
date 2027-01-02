import { Component, signal, WritableSignal } from '@angular/core';
import { ICreateJobDTO, IjobCategory } from '../../services/ICommonInterface';
import { CommonService } from '../../services/common-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { JwtService } from '../../services/jwt-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-recruiter-post-job',
  styleUrl: './recruiter-post-job.css',
  templateUrl: './recruiter-post-job.html',
})
export class RecruiterPostJob {
  isSubmit = signal<boolean>(false);
  isSaving = signal<boolean>(false);
  userId = signal<number>(0);
  companyId = signal<number>(0);
  jobCategory: WritableSignal<IjobCategory[]> = signal<IjobCategory[]>([]);

  constructor(private service: CommonService, private jwtService: JwtService) { }

  ngOnInit(): void {
    this.jobCategories();
    const id = Number(this.jwtService.getUserData()?.userId);
    this.userId.set(id);
    this.recruiterProfile(this.userId());
  }

  // Fetching Recruiter Profile
  recruiterProfile(userId: Number) {
    this.service.recruiterProfile(userId).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.companyId.set(res?.companyId);
        }
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  // Fetching Job Category
  jobCategories() {
    this.service.getJobCategory().subscribe({
      next: (res) => {
        if (res) {
          this.jobCategory.set(res);
        }
      },
      error: (err) => {
        console.log(err);
        this.jobCategory.set([]);
      }
    })
  }

  jobPost = new FormGroup({
    jobTitle: new FormControl('', Validators.required),
    description: new FormControl('', Validators.required),
    jobType: new FormControl('', Validators.required),
    location: new FormControl('', Validators.required),
    categoryId: new FormControl('', Validators.required),
    experienceRequired: new FormControl('', Validators.required),
    minSalary: new FormControl('', Validators.required),
    maxSalary: new FormControl('', Validators.required),
    closingDate: new FormControl('', Validators.required),
  });

  get jobTitle() { return this.jobPost.get('jobTitle'); }
  get description() { return this.jobPost.get('description'); }
  get jobType() { return this.jobPost.get('jobType'); }
  get location() { return this.jobPost.get('location'); }
  get categoryId() { return this.jobPost.get('categoryId'); }
  get experienceRequired() { return this.jobPost.get('experienceRequired'); }
  get minSalary() { return this.jobPost.get('minSalary'); }
  get maxSalary() { return this.jobPost.get('maxSalary'); }
  get closingDate() { return this.jobPost.get('closingDate'); }

  jobPostSubmit() {
    this.isSubmit.set(true);
    if (this.jobPost.invalid) {
      return;
    }
    this.isSaving.set(true);

    const jobValue = this.jobPost.value;

    const jobData: ICreateJobDTO = {
      companyId: Number(this.companyId() ?? 0),
      postedByUserId: Number(this.userId() ?? 0),
      jobTitle: jobValue.jobTitle ?? '',
      description: jobValue.description ?? '',
      jobType: jobValue.jobType ?? '',
      location: jobValue.location ?? '',
      categoryId: Number(jobValue.categoryId ?? 0),
      experienceRequired: jobValue.experienceRequired ?? '',
      minSalary: Number(jobValue.minSalary ?? 0),
      maxSalary: Number(jobValue.maxSalary ?? 0),
      closingDate: jobValue.closingDate ?? '',
    };

    this.service.recruiterJobPost(jobData).subscribe({
      next: (res) => {
        if (res) {
          console.log(res);
          this.jobPost.reset({
            jobTitle: '',
            description: '',
            jobType: '',
            location: '',
            categoryId: '',
            experienceRequired: '',
            minSalary: '',
            maxSalary: '',
            closingDate: '',
          });
          this.isSubmit.set(false);
        }
         this.isSaving.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isSaving.set(false);
      }
    });

  }
}
