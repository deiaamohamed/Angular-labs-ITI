import { Injectable } from '@angular/core';
import { Icategory } from '../models/icategory';

@Injectable({
  providedIn: 'root',
})
export class SCategory {
    categories: Icategory[] = [
    { id: 1, name: 'Phones' },
    { id: 2, name: 'Laptops' },
    { id: 3, name: 'Audio' },
    { id: 4, name: 'TV' },
  ];

  getCategories(){
    return this.categories;
  }
}
