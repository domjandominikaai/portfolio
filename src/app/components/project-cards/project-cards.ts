import { CommonModule } from '@angular/common';
import { Project } from '../../models/project.models';
import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-project-cards',
  imports: [CommonModule],
  templateUrl: './project-cards.html',
  styleUrl: './project-cards.scss',
})
export class ProjectCards {
  @Input({ required: true }) project!: Project;
}
