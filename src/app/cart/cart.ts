import { Component } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [RouterOutlet],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  pid:any;pname:any;price:any;description:any;pimage:any
constructor(ob:ActivatedRoute){
  ob.queryParams.subscribe(d=>{
this.pid=d["a1"],
this.pname=d["a2"],
this.price=d["a3"],
this.description=d["a4"],
this.pimage=d["a5"]
  });
}
}
