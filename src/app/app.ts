import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pizzaapp');
  boolean =false;

  sid:number = 100
  sname:string='raj'
  mycls:string='hi'
  url:string="http://google.com"
abc:string="font-weight:bold";
  // myfunc(){
  //   let mycls={
  //     hi:true,
  //     welcome:true
  //   };
  //   return mycls;

  // }
  // myfunc(){
  //   let mycls={
  //     hi:true,
  //     welcome:true
  //   };
  //   return mycls;

  // }}
  // stylefunc(){
  //   let mycss=font-weight:'bold'
   }
