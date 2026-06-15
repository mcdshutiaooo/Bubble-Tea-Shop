import { Component } from '@angular/core';

import { BubbleTeaOption } from '../../core/models/bubble-tea-option.model';
import { OptionCardComponent } from '../../shared/ui/option-card/option-card.component';

@Component({
  selector: 'app-home-page',
  imports: [OptionCardComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  protected readonly options: BubbleTeaOption[] = [
    {
      name: 'Tea Base',
      description: 'Start with jasmine green, roasted oolong, or a bold black milk tea foundation.',
      accent: '#8fbf73'
    },
    {
      name: 'Toppings',
      description: 'Layer pearls, pudding, crystal boba, cheese foam, and seasonal jellies.',
      accent: '#2f9c95'
    },
    {
      name: 'Sweetness',
      description: 'Tune sugar and ice levels for a drink that feels personal from the first sip.',
      accent: '#f1a65f'
    }
  ];
}
