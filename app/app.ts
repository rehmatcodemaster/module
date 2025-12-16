import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Login } from "./users/login/login";
import { Signup } from './users/signup/signup';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink,RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App{
     
}
