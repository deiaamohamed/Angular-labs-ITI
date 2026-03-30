import { Component } from '@angular/core';
import { Icourse } from '../../models/icourse';
import { Icateggory } from '../../models/icateggory';
import { NgClass } from "@angular/common";
import { FormsModule, NgForm } from '@angular/forms';
import { Highlight } from "../../directives/highlight";

@Component({
  selector: 'app-courses',
  imports: [NgClass, FormsModule, Highlight],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
selectedCat:Number=1;
  courses: Icourse[] = [
  // Programming (catId: 1)
  {
    id: 1,
    title: 'Angular Complete Guide',
    instructor: 'Maximilian Schwarzmüller',
    price: 299,
    seats: 50,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Angular_full_color_logo.svg',
    catId: 1
  },
  {
    id: 2,
    title: 'Node.js & Express Bootcamp',
    instructor: 'Jonas Schmedtmann',
    price: 249,
    seats: 40,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg',
    catId: 1
  },
  {
    id: 3,
    title: 'Python for Data Science',
    instructor: 'Jose Portilla',
    price: 199,
    seats: 60,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg',
    catId: 1
  },
  {
    id: 4,
    title: 'React & TypeScript Masterclass',
    instructor: 'Academind Team',
    price: 279,
    seats: 35,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    catId: 1
  },

  // Design (catId: 2)
  {
    id: 5,
    title: 'UI/UX Design Fundamentals',
    instructor: 'Daniel Walter Scott',
    price: 229,
    seats: 45,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Sketch_Logo.svg',
    catId: 2
  },
  {
    id: 6,
    title: 'Figma: From Zero to Hero',
    instructor: 'Phlearn Team',
    price: 189,
    seats: 55,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg',
    catId: 2
  },
  {
    id: 7,
    title: 'Adobe Photoshop Masterclass',
    instructor: 'Daniel Scott',
    price: 219,
    seats: 30,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg',
    catId: 2
  },
  {
    id: 8,
    title: 'Graphic Design Bootcamp',
    instructor: 'Derrick Mitchell',
    price: 179,
    seats: 50,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Adobe_InDesign_CC_icon.svg',
    catId: 2
  },

  // Marketing (catId: 3)
  {
    id: 9,
    title: 'Complete Digital Marketing Course',
    instructor: 'Rob Percival',
    price: 249,
    seats: 70,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_Ads_logo.svg',
    catId: 3
  },
  {
    id: 10,
    title: 'SEO 2025: Complete SEO Training',
    instructor: 'Brad Hussey',
    price: 199,
    seats: 45,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Google-favicon-2015.png',
    catId: 3
  },
  {
    id: 11,
    title: 'Social Media Marketing Masterclass',
    instructor: 'Phil Ebiner',
    price: 169,
    seats: 60,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png',
    catId: 3
  },
  {
    id: 12,
    title: 'Email Marketing with Mailchimp',
    instructor: 'Lauren Monks',
    price: 149,
    seats: 25,
    imgURL: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Mailchimp-logo-icon.png/240px-Mailchimp-logo-icon.png',
    catId: 3
  }
];

catgories:Icateggory[]=[
  {
    id:1,
    name:"Programming"
  },
  {
    id:2,
    name:"Desgin"
  },
  {
    id:3,
    name:"Marketing"
  }
]
register(index:number){

    this.courses[index].seats--;

}
}
