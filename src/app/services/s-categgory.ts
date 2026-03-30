import { Injectable } from '@angular/core';
import { Icateggory } from '../models/icateggory';

@Injectable({
  providedIn: 'root',
})
export class SCateggory {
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

getCateogries(){
  return this.catgories;
}
}
