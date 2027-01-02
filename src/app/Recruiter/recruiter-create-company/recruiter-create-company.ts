import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonService } from '../../services/common-service';
import { JwtService } from '../../services/jwt-service';
import { ICompanyAccountDTO, ICompanyAccountPutRequestDTO, IRecruiterProfileDTO } from '../../services/ICommonInterface';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-recruiter-create-company',
  styleUrl: './recruiter-create-company.css',
  templateUrl: './recruiter-create-company.html',
})
export class RecruiterCreateCompany {
  isSubmit = signal<boolean>(false);
  recruiterProfile = signal<IRecruiterProfileDTO | null>(null);
  recruiterCompany = signal<ICompanyAccountDTO | null>(null);
  selectedLogoFile = signal<File | null>(null);
  companyId = signal<Number>(0);
  isSaving = signal<boolean>(false);
  constructor(private service: CommonService, private JwtService: JwtService, private router: Router) { };

  CompanyForm = new FormGroup({
    comanyName: new FormControl('', Validators.required),
    industry: new FormControl('', Validators.required),
    companySize: new FormControl('', Validators.required),
    companyLogo: new FormControl('', Validators.required),
    companyDescriptions: new FormControl('', Validators.required),
    companyWebsiteURL: new FormControl('', Validators.required),
    countary: new FormControl('', Validators.required),
    state: new FormControl('', Validators.required),
    city: new FormControl('', Validators.required),
    officeAddress: new FormControl('', Validators.required),
    linkedinURL: new FormControl('', Validators.required),
  });
  get comanyName() { return this.CompanyForm.get('comanyName') };
  get industry() { return this.CompanyForm.get('industry') };
  get companySize() { return this.CompanyForm.get('companySize') };
  get companyLogo() { return this.CompanyForm.get('companyLogo') };
  get companyDescriptions() { return this.CompanyForm.get('companyDescriptions') };
  get companyWebsiteURL() { return this.CompanyForm.get('companyWebsiteURL') };
  get countary() { return this.CompanyForm.get('countary') };
  get state() { return this.CompanyForm.get('state') };
  get city() { return this.CompanyForm.get('city') };
  get officeAddress() { return this.CompanyForm.get('officeAddress') };
  get linkedinURL() { return this.CompanyForm.get('linkedinURL') };

  ngOnInit() {
    const id = Number(this.JwtService.getUserData()?.userId);
    this.service.recruiterProfile(id).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.recruiterProfile.set(res);
          this.recruiterCompanyProfile(Number(res.companyId));
          this.companyId.set(Number(res.companyId));
        }
      },
      error: (err) => {
        console.log(err);
      }
    });
  };

  recruiterCompanyProfile(companyId: Number) {
    this.service.recruiterCompany(Number(companyId)).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.recruiterCompany.set(res);
        }
      },
      error: (err) => {
        console.log(err);
      }
    })
  }


  onLogoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.selectedLogoFile.set(file);

    if (file) {
      this.CompanyForm.patchValue({ companyLogo: file.name });
    }
  }


  CompanyFormSubmit() {
    this.isSubmit.set(true);
    if (this.CompanyForm.invalid) {
      return;
    }

    const comProfileData = this.CompanyForm.value;

    const companyProfileData: ICompanyAccountPutRequestDTO = {
      companyName: comProfileData.comanyName ?? '',
      industry: comProfileData.industry ?? '',
      companySize: comProfileData.companySize ?? '',
      companyLogo: comProfileData.companyLogo ?? '',
      logoFile: this.selectedLogoFile(),
      description: comProfileData.companyDescriptions ?? '',
      websiteUrl: comProfileData.companyWebsiteURL ?? '',
      country: comProfileData.countary ?? '',
      state: comProfileData.state ?? '',
      city: comProfileData.city ?? '',
      officeAddress: comProfileData.officeAddress ?? '',
      linkedInUrl: comProfileData.linkedinURL ?? '',
    };

    this.isSaving.set(true);
    const formData = new FormData();
    formData.append('CompanyName', companyProfileData.companyName);
    formData.append('Industry', companyProfileData.industry ?? '');
    formData.append('CompanySize', companyProfileData.companySize ?? '');
    formData.append('CompanyLogo', companyProfileData.companyLogo ?? '');
    formData.append('Description', companyProfileData.description ?? '');
    formData.append('WebsiteUrl', companyProfileData.websiteUrl ?? '');
    formData.append('Country', companyProfileData.country ?? '');
    formData.append('State', companyProfileData.state ?? '');
    formData.append('City', companyProfileData.city ?? '');
    formData.append('OfficeAddress', companyProfileData.officeAddress ?? '');
    formData.append('LinkedInUrl', companyProfileData.linkedInUrl ?? '');

    if (companyProfileData.logoFile) {
      formData.append('LogoFile', companyProfileData.logoFile);
    }

    // Service call me `formData` bhejo:
    this.service.recruiterCompanyCreateProfile(this.companyId(), formData).subscribe({
      next: (res) => {
        if (res) {
          //  console.log(res);
          this.isSaving.set(false);
          this.router.navigate(['recruiter-company-profile']);
        }
      },
      error: (err) => {
        console.log(err);
        this.isSaving.set(false);
      }
    })
  }
}
