import { Component, inject } from '@angular/core';
import { Icourse } from '../../models/icourse';
import { Icateggory } from '../../models/icateggory';
import { NgClass } from "@angular/common";
import { FormsModule, NgForm } from '@angular/forms';
import { Highlight } from "../../directives/highlight";
import { SCourse } from '../../services/s-course';
import { SCateggory } from '../../services/s-categgory';

@Component({
  selector: 'app-courses',
  imports: [NgClass, FormsModule, Highlight],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
selectedCat:number=0;
Scourse=inject(SCourse)
Scategory=inject(SCateggory)
courses:Icourse[]=this.Scourse.getCourses();
fcourses:Icourse[]=this.courses;
categories:Icateggory[]=this.Scategory.getCateogries();
filter(){
  return this.fcourses=this.Scourse.getCourseByCatId(this.selectedCat)
}
register(index:number){

    this.fcourses[index].seats--;

}
}
