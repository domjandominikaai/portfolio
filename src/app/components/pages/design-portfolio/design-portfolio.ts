import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../../services/project.service';

@Component({
  selector: 'app-design-portfolio',
  imports: [CommonModule],
  templateUrl: './design-portfolio.html',
  styleUrl: './design-portfolio.scss',
})
export class DesignPortfolio {
  designProjects: any[] = [];

  constructor(private projectService: ProjectService) { }

  ngOnInit(): void {
    this.projectService.getProjects().subscribe({
      next: (data) => {
        // Ha az adatbázisodban minden benne van, itt szűrhetünk csak a designra:
        // Így írd át a sort:
        this.designProjects = data.filter((p: any) => p.category === 'design' || p.type === 'design');

        // VAGY ha minden adat ide kell, akkor simán:
        // this.designProjects = data;
      },
      error: (err) => console.error('Hiba:', err)
    });
  }

}
