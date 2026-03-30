import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDisable]',
})
export class Disable {
  constructor(private ele:ElementRef,private render2:Renderer2) {}

  @HostListener('click')
 diss(){
    this.render2.setAttribute(this.ele.nativeElement,'disabled','true');
    this.render2.setStyle(this.ele.nativeElement,'opacity','0.5');
    this.render2.setProperty(this.ele.nativeElement,'innerText','Processing...');
    setTimeout(() => {
    this.render2.removeAttribute(this.ele.nativeElement,'disabled');
    this.render2.setStyle(this.ele.nativeElement,'opacity','1');
    this.render2.setProperty(this.ele.nativeElement,'innerText','Buy');    
  }, 3000);
}
}

