import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private r:Router){
  
  }
  error:string='';
validate(){
  var a=(document.getElementById("uid") as HTMLInputElement).value
  var b=(document.getElementById("pwd") as HTMLInputElement).value
  if(a=="admin" && b=="india"){
    sessionStorage.setItem("uid",a);
this.r.navigate(['menu']);
  }
  else{
  this.error="invalid credentiasls";
  }
}
}
