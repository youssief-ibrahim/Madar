import { Directive, ElementRef, afterNextRender, inject, DestroyRef } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
})
export class ScrollReveal {

  private readonly element = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {

      const el = this.element.nativeElement;

      el.classList.add('scroll-hidden');

      const observer = new IntersectionObserver(([entry]) => {

        if (entry.isIntersecting) {
          el.classList.add('scroll-visible');
          observer.unobserve(el);
        }

      }, {
        threshold: 0.1
      });

      observer.observe(el);

      this.destroyRef.onDestroy(() => observer.disconnect());

    });
  }
}