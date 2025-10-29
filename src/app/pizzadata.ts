import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Pizzadata {
  add(x:number,y:number){
    var c=x+y;
    return 'the sum is '+c;
  }

  pizzadetails:any[]=
  [
      {pizzaid:'100', pizzaname:'AussiePizza', description:'australian veg pizza',price:220, pimage:'/assets/AussiePizza.jpg'},
      {pizzaid:'200', pizzaname:'capricciosa', description:'veg capricciosa ',price:520, pimage:'/assets/capricciosa.jpg'},
      {pizzaid:'300', pizzaname:'CheeseNCornPizza', description:'popular cheese pizza',price:320, pimage:'/assets/CheeseNCornPizza.jpg'},
      {pizzaid:'400', pizzaname:'ChickenPizza', description:'chicken indian type',price:250, pimage:'/assets/ChickenPizza.jpg'},
      {pizzaid:'500', pizzaname:'farmhouse', description:'veg farm pizza',price:290, pimage:'/assets/farmhouse.jpg'},
      {pizzaid:'600', pizzaname:'hawaiian', description:'non veg pizza',price:350, pimage:'/assets/hawaiian.jpg'},
      {pizzaid:'700', pizzaname:'KaleAndSausagePizza', description:'veg souce pizza',price:270, pimage:'/assets/KaleAndSausagePizza.jpg'},
      {pizzaid:'800', pizzaname:'MacnCheesePizza', description:'cheese veg pizza',price:310, pimage:'/assets/MacnCheesePizza.jpg'},
      {pizzaid:'900', pizzaname:'MexicanGreenWavePizza', description:'maxican style pizza',price:260, pimage:'/assets/MexicanGreenWavePizza.jpg'},
  
  ];
}
