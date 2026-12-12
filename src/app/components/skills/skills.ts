import { Component } from '@angular/core';
import { SKILLS } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({
  imports: [Reveal],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {
  protected readonly groups = SKILLS;
}
