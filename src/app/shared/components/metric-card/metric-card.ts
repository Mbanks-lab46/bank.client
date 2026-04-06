import { booleanAttribute, Component, input } from '@angular/core';

@Component({
  selector: 'app-metric-card',
  standalone: true,
  imports: [],
  templateUrl: './metric-card.html',
  styleUrl: './metric-card.scss',
})
export class MetricCard {
  label = input<string | null>('');
  value = input<string | null>('');
  trend = input<string | null>('');
  up = input<boolean | null, any>(null, { transform: booleanAttribute });
  down = input<boolean | null, any>(null, { transform: booleanAttribute });
}
