import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  Renderer2
} from '@angular/core';

/**
 * Directive HighlightDirective
 * Surbrille un élément au survol avec une couleur configurable
 *
 * Usage:
 * <div appHighlight highlightColor="yellow">Survol-moi</div>
 * <div appHighlight>Couleur par défaut (lightblue)</div>
 */
@Directive({
  selector: '[appHighlight]',
  standalone: false
})
export class HighlightDirective {
  @Input() highlightColor = 'lightblue';
  @Input() highlightBgColor = 'rgba(100, 200, 255, 0.1)';

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.highlight(this.highlightBgColor);
    this.renderer.setStyle(this.el.nativeElement, 'cursor', 'pointer');
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'scale(1.02)');
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'all 0.2s ease');
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.highlight('transparent');
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'scale(1)');
  }

  private highlight(color: string): void {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', color);
  }
}
