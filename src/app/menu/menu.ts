import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Pizzadata } from '../pizzadata';
import { DiscountPipe } from '../discount-pipe';
@Component({
  selector: 'app-menu',
  imports: [RouterLink,CommonModule,DiscountPipe],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  res:any;pizzadetails:any;
  constructor(private ob:Pizzadata){
   this.res=ob.add(10,20);this.pizzadetails=ob.pizzadetails;
  }

hi(){
  this.ob
}
  
   
}
