import { Routes } from '@angular/router';
import { RecruiterRegistration } from './Recruiter/recruiter-registration/recruiter-registration';
import { RecruiterEmailVerify } from './Recruiter/recruiter-email-verify/recruiter-email-verify';
import { RecruiterRegistrationSuccessfully } from './Recruiter/recruiter-registration-successfully/recruiter-registration-successfully';
import { RecruiterLogin } from './Recruiter/recruiter-login/recruiter-login';
import { RecruiterDashboard } from './Recruiter/recruiter-dashboard/recruiter-dashboard';
import { RecruiterForgotPassword } from './Recruiter/recruiter-forgot-password/recruiter-forgot-password';
import { RecruiterForgotPasswordOTPVerification } from './Recruiter/recruiter-forgot-password-otpverification/recruiter-forgot-password-otpverification';
import { RecruiterNewForgotPasswordAdd } from './Recruiter/recruiter-new-forgot-password-add/recruiter-new-forgot-password-add';
import { RecruiterCreateCompany } from './Recruiter/recruiter-create-company/recruiter-create-company';

export const routes: Routes = [
     { path: '', component: RecruiterLogin },
    { path: 'recruiter-registration', component: RecruiterRegistration },
    { path: 'recruiter-email-verify', component: RecruiterEmailVerify },
    { path: 'recruiter-registration-successfully', component: RecruiterRegistrationSuccessfully },
    { path: 'recruiter-login', component: RecruiterLogin },
    { path: 'recruiter-dashboard', component: RecruiterDashboard },
    { path: 'recruiter-forgot-password', component: RecruiterForgotPassword },
    { path: 'recruiter-forgot-password-otp-verification', component: RecruiterForgotPasswordOTPVerification },
    { path: 'recruiter-new-forgot-password-add', component: RecruiterNewForgotPasswordAdd },
    { path: 'recruiter-create-company', component: RecruiterCreateCompany },
    { path: '**', redirectTo: '', pathMatch: 'full' },
];
