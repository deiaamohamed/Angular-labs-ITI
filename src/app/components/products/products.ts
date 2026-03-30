import { Component, EventEmitter, inject, Input, OnChanges, Output } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, NgClass } from "@angular/common";
import { Highlight } from '../../directives/highlight';
import { ReversePipe } from '../../pipes/reverse-pipe';
import { DisscountPipe } from '../../pipes/disscount-pipe';
import { Disable } from "../../directives/disable";
import { SProduct } from '../../services/s-product';

@Component({
  selector: 'app-products', 
  imports: [FormsModule, NgClass, Highlight, CurrencyPipe, ReversePipe, DisscountPipe, Disable],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnChanges {
@Input() selctedCatId:number=0;
@Output() changedTotalPrice:EventEmitter<number>=new EventEmitter<number>();
  totalPrice:number=0;
  Sproducts=inject(SProduct)
  products: Iproduct[]=this.Sproducts.getProducts();

  fproducts:Iproduct[]=this.products;

   buy(price:number,quantity:string) {
    this.totalPrice+=price* +quantity
    console.log(this.totalPrice);
    this.changedTotalPrice.emit(this.totalPrice);
  }
  ngOnChanges(): void {
    this.fproducts=this.Sproducts.getProductByCatId(this.selctedCatId);  
  }
  
}
