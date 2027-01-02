import { Component, signal, WritableSignal } from '@angular/core';
import { CommonService } from '../../services/common-service';
import { JwtService } from '../../services/jwt-service';
import { ICompanyAccountDTO, IRecruiterProfileDTO } from '../../services/ICommonInterface';
import { Loading } from '../../shared/loading/loading';
import { DataNotAvailable } from '../../shared/data-not-available/data-not-available';

@Component({
  imports: [Loading, DataNotAvailable],
  selector: 'app-recruiter-company-profile',
  styleUrl: './recruiter-company-profile.css',
  templateUrl: './recruiter-company-profile.html',
})
export class RecruiterCompanyProfile {
  isLoadingCompany = signal<boolean>(true);
  recruiterProfile = signal<IRecruiterProfileDTO | null>(null);
  recruiterCompany: WritableSignal<ICompanyAccountDTO | null> = signal<ICompanyAccountDTO | null>(null);
  constructor(private service: CommonService, private JwtService: JwtService) { }

  ngOnInit() {
    const id = Number(this.JwtService.getUserData()?.userId);
    this.recruiterMainProfile(id)
  };

  recruiterMainProfile(id: Number) {
    this.service.recruiterProfile(id).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.recruiterProfile.set(res);
          this.recruiterCompanyProfile(Number(res.companyId));
        }
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  recruiterCompanyProfile(companyId: Number) {
    this.isLoadingCompany.set(true);
    this.service.recruiterCompany(Number(companyId)).subscribe({
      next: (res) => {
        if (res) {
          console.log(res);
          this.recruiterCompany.set(res ?? null);
          this.isLoadingCompany.set(false);
        }
      },
      error: (err) => {
        console.log(err);
        this.recruiterCompany.set(null);
        this.isLoadingCompany.set(false);
      }
    })
  }
}
