import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({
  imports: [Reveal],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly profile = PROFILE;
  // Enlace para llamar: quita los espacios y añade el prefijo de España
  protected readonly phoneHref = 'tel:+34' + PROFILE.phone.replace(/\s/g, '');
}
