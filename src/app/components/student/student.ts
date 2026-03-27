import { Component } from '@angular/core';
import { Istudent } from '../../models/istudent';
@Component({
  selector: 'app-student',
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {
   st:Istudent={
    id:1,
    name:"deiaa mohamed",
    age:24,
    img:"https://images.unsplash.com/photo-1774105340146-1364fae3b10e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMXx8fGVufDB8fHx8fA%3D%3D"
  }
}
