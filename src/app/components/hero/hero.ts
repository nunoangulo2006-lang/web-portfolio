import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  imports: [],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly profile = PROFILE;
  // El nombre se separa en letras para animarlas una a una
  protected readonly letters = [...PROFILE.name];
}
