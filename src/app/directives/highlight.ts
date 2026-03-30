import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class Highlight {
  constructor(private elem:ElementRef,private render2:Renderer2) {
    
  }
@HostListener('mouseenter')
  mouseover(){
        this.render2.setStyle(this.elem.nativeElement,'background-color','green');

  }
@HostListener('mouseleave')
  mouseout(){
          this.render2.setStyle(this.elem.nativeElement,'background-color','red');
  
  }
}
