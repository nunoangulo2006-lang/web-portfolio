import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly name = PROFILE.name;
  protected readonly links = [
    { label: 'Sobre mí', href: '#about' },
    { label: 'Proyectos', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contacto', href: '#contact' },
  ];
}
