import { Component, inject } from '@angular/core';
import { Products } from '../products/products';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';
import { SCategory } from '../../services/s-category';
@Component({
  selector: 'app-orders',
  imports: [Products,FormsModule],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders {
    selectedCatId:number=0;
  totalPrice:number=0;
  Scategory=inject(SCategory);
  categories:Icategory[]=this.Scategory.getCategories();
  setTotalPrice(totalPrice:number){
      this.totalPrice=totalPrice;
  }
}
