import { Routes } from '@angular/router';
import {Login} from './users/login/login'
import {Signup} from './users/signup/signup'
export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'signup', component: Signup }
];
