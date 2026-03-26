import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ProjectCards } from '../../project-cards/project-cards';
import { ProjectService } from '../../../services/project.service';
import { Project } from '../../../models/project.models';


@Component({
  selector: 'app-web-portfolio',
  imports: [CommonModule, ProjectCards],
  templateUrl: './web-portfolio.html',
  styleUrl: './web-portfolio.scss',
})
export class WebPortfolio {
  webProjects: Project[] = [];

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.projectService.getProjectsByType('web').subscribe({
      next: (data) => this.webProjects = data,
      error: (err) => console.error('Hiba az adatok lekérésekor:', err)
    });
  }
}
