import { Routes } from '@angular/router';
import { ChallengeListComponent } from './components/challenge-list/challenge-list.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { SurpriseComponent } from './components/surprise/surprise.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'list', component: ChallengeListComponent },
    { path: 'surprise', component: SurpriseComponent },
    { path: '', redirectTo: 'list', pathMatch: 'full' },
    { path: '**', redirectTo: 'login' }
];