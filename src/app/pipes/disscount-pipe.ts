import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'disscount',
})
export class DisscountPipe implements PipeTransform {
  transform(value: number, diss:number=10): number {
    return value-(diss*10);
  }
}
