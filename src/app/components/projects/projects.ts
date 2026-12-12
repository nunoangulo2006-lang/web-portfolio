import { Component } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({
  imports: [Reveal],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly projects = PROJECTS;
}
