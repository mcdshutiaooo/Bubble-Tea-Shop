import { Component, input } from '@angular/core';

import { BubbleTeaOption } from '../../../core/models/bubble-tea-option.model';

@Component({
  selector: 'app-option-card',
  imports: [],
  templateUrl: './option-card.component.html',
  styleUrl: './option-card.component.scss'
})
export class OptionCardComponent {
  readonly option = input.required<BubbleTeaOption>();
}
