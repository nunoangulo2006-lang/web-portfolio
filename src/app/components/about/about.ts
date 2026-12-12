import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {
  protected readonly bio = PROFILE.bio;
}
