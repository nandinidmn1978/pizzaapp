import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount'
})
export class DiscountPipe implements PipeTransform {
  transform(x:number,...args:number[]) {
    x=x+10;
    return x;
  }
  // transform(value: unknown, ...args: unknown[]): unknown {
  //   return null;
  // }

}
