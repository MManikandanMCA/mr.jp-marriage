import { Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding-config';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { KolamOrnamentComponent } from '../cultural-decorations/kolam-ornament.component';

@Component({
  selector: 'app-wedding-invitation',
  standalone: true,
  imports: [RevealOnScrollDirective, KolamOrnamentComponent],
  templateUrl: './wedding-invitation.component.html',
  styleUrl: './wedding-invitation.component.scss',
})
export class WeddingInvitationComponent {
  readonly config = WEDDING_CONFIG;
}
