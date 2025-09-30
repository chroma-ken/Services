import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FunctionService } from '../services/function.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  cartItems:any[] = [];
  constructor(private service: FunctionService) {}
  ngOnInit(){
    this.cartItems = this.service.getCartItems();
  }

  get totalItems(){
    return this.service.getCartTotalItems();
  }
  get totalPrice(){
    return this.service.getCartTotalPrice();
  }

}
