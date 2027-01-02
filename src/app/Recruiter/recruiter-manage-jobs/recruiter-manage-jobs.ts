import { Component, computed, signal, WritableSignal } from '@angular/core';
import { CommonService } from '../../services/common-service';
import { JwtService } from '../../services/jwt-service';
import { IJobDTO } from '../../services/ICommonInterface';
import { Loading } from '../../shared/loading/loading';
import { DataNotAvailable } from '../../shared/data-not-available/data-not-available';

@Component({
  imports: [Loading, DataNotAvailable],
  selector: 'app-recruiter-manage-jobs',
  styleUrl: './recruiter-manage-jobs.css',
  templateUrl: './recruiter-manage-jobs.html',
})
export class RecruiterManageJobs {
  isLoading = signal<boolean>(true);
  updatingJobId = signal<number | null>(null);
  manageJobs: WritableSignal<IJobDTO[]> = signal<IJobDTO[]>([]);
  userId = signal<number>(0);
  selectedFilter = signal<'All' | 'Active' | 'Closed'>('All');

  totalCount = computed(() => this.manageJobs().length);
  activeCount = computed(() => this.manageJobs().filter((job) => job.status === 'Active').length);
  closedCount = computed(() => this.manageJobs().filter((job) => job.status === 'Closed').length);
  filteredJobs = computed(() => {
    const filter = this.selectedFilter();
    const jobs = this.manageJobs();
    if (filter === 'Active') return jobs.filter((job) => job.status === 'Active');
    if (filter === 'Closed') return jobs.filter((job) => job.status === 'Closed');
    return jobs;
  });

  setFilter(filter: 'All' | 'Active' | 'Closed') {
    this.selectedFilter.set(filter);
  }
  constructor(private service: CommonService, private jwtService: JwtService) { };

  ngOnInit() {
    const id = Number(this.jwtService.getUserData()?.userId);
    this.userId.set(id);
    this.getrecruiterJob(this.userId());
  };

  getrecruiterJob(UserId: Number) {
    this.isLoading.set(true);
    this.service.recruiterJobGet(UserId).subscribe({
      next: (res) => {
        if (res) {
          console.log(res);
          this.manageJobs.set(res);
          this.isLoading.set(false);
        }
      },
      error: (err) => {
        console.log(err);
        this.isLoading.set(false);
      }
    });
  }

  // toggleJobStatus(job: IJobDTO, newStatus: 'Active' | 'Closed', jobId: Number) {
  //   this.manageJobs.update((list) =>
  //     list.map((item) =>
  //       item === job ? { ...item, status: newStatus } : item
  //     )
  //   );

  //   this.service.recruiterJobClosed(jobId).subscribe({
  //     next: (res) => {
  //       if (res) {
  //         console.log(res);
  //       }
  //     },
  //     error: (err) => {
  //       console.log(err);
  //     }
  //   })
  // }

  toggleJobStatus(job: IJobDTO, newStatus: 'Active' | 'Closed', jobId: number) {
    if (!jobId || this.updatingJobId() === jobId) {
      return;
    }

    this.updatingJobId.set(jobId);

    const request$ =
      newStatus === 'Closed'
        ? this.service.recruiterJobClosed(jobId)
        : this.service.recruiterJobActive(jobId);

    request$.subscribe({
      next: (res) => {
        this.manageJobs.update((list) =>
          list.map((item) =>
            item.jobId === jobId ? { ...item, status: newStatus } : item
          )
        );
        this.updatingJobId.set(null);
      },
      error: (err) => {
        console.log(err);
        this.updatingJobId.set(null);
      },
    });
  }
}
