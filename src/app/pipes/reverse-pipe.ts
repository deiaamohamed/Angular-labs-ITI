import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
})
export class ReversePipe implements PipeTransform {
  transform(value: string): string {
    let reversed: string = '';
    for (let i = value.length - 1; i >= 0; i--) {
      reversed += value[i];
    }
    return reversed;
  }
}
