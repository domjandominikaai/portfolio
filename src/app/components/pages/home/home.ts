import { CommonModule } from '@angular/common';
import { Component, AfterViewInit, ElementRef, Renderer2, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  // Eltároljuk az observert, hogy később le tudjuk állítani
  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    // 1. Megkeressük az összes .reveal osztályú elemet
    const targets = this.el.nativeElement.querySelectorAll('.reveal');
    if (!targets.length) return;

    // 2. Beállítjuk az observert
    // Csak akkor indul, ha az elem 20%-a már látható
    const options = {
      root: null, // A böngésző ablaka
      rootMargin: '0px 0px -50px 0px', // Kicsit az alja előtt indul
      threshold: 0.2 
    };

    // 3. Létrehozzuk az observert
    this.observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        // Ha az elem láthatóvá válik:
        if (entry.isIntersecting) {
          // Hozzáadjuk az 'active' osztályt
          this.renderer.addClass(entry.target, 'active');
          // Leállítjuk a figyelést erre az elemre (elég egyszer beúsznia)
          observer.unobserve(entry.target);
        }
      });
    }, options);

    // 4. Elindítjuk a figyelést az összes célponton
    targets.forEach((target: any) => this.observer?.observe(target));
  }

  // Megtisztítjuk a memóriát, ha elnavigálunk az oldalról
  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
