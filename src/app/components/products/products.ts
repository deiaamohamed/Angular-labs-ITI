import { Component } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, NgClass } from "@angular/common";
import { Highlight } from '../../directives/highlight';
import { ReversePipe } from '../../pipes/reverse-pipe';
import { DisscountPipe } from '../../pipes/disscount-pipe';
import { Disable } from "../../directives/disable";

@Component({
  selector: 'app-products', 
  imports: [FormsModule, NgClass, Highlight, CurrencyPipe, ReversePipe, DisscountPipe, Disable],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  totalPrice:number=0;
  selectedCatId:number=1;
  products: Iproduct[] = [
  {
    id: 1,
    name: 'iPhone 15',
    price: 1099,
    quantity: 10,
    imgURL: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
    catId: 1
  },
  {
    id: 2,
    name: 'MacBook Air',
    price: 1299,
    quantity: 4,
    imgURL: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80',
    catId: 2
  },
  {
    id: 3,
    name: 'Sony WH-1000XM5',
    price: 349,
    quantity: 15,
    imgURL: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    catId: 3
  },
 {
  id: 4,
  name: 'Samsung QLED TV',
  price: 1000,
  quantity: 1,
  imgURL: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&w=800&q=80',
  catId: 4
},
  {
    id: 5,
    name: 'Dell XPS 13',
    price: 1149,
    quantity: 0,
    imgURL: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=800&q=80',
    catId: 2
  },
  {
    id: 6,
    name: 'AirPods Pro',
    price: 249,
    quantity: 20,
    imgURL: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80',
    catId: 3
  },
];
  categories: Icategory[] = [
    { id: 1, name: 'Phones' },
    { id: 2, name: 'Laptops' },
    { id: 3, name: 'Audio' },
    { id: 4, name: 'TV' },
  ];
   buy(price:number,quantity:string) {
    this.totalPrice+=price* +quantity
    return this.totalPrice
    
  }
}
