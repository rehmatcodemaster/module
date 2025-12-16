import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Login } from './login/login';
import { Signup } from './signup/signup';

@NgModule({
  imports: [
    CommonModule,
    Login ,  // ✅ import standalone componen
    Signup  // ✅ import standalone componen
  ],
  exports: [
    Login,
    Signup
  ]
})
export class UsersModule {}
