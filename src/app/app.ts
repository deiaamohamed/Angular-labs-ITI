import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';  
import {Home} from './components/home/home';
import { Footer } from './components/footer/footer';
import { Student } from './components/student/student';
import { Products } from "./components/products/products";
import { Courses } from "./components/courses/courses";
import { Orders } from "./components/orders/orders";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Home, Footer, Student, Products, Courses, Orders],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Day1');
}
