import { Component, input, OnChanges } from '@angular/core';
import { Transaction } from '../../../core/models/transaction';

interface ChartBar {
  label: string;
  height: number;  // percentage 0–100
  amount: number;
  isToday: boolean;
}

@Component({
  selector: 'app-spend-chart',
  standalone: true,
  imports: [],
  templateUrl: './spend-chart.html',
  styleUrl: './spend-chart.scss',
})
export class SpendChart implements OnChanges {
  transactions = input<Transaction[]>([]);
  bars: ChartBar[] = [];
  readonly DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  ngOnChanges(): void {
    this.buildChart();
  }

  private buildChart(): void {
    const today = new Date();
    const todayIndex = (today.getDay() + 6) % 7; // Mon=0 … Sun=6

    // Build spending totals per day-of-week for the last 7 days
    const totals = new Array(7).fill(0);
    this.transactions()?.filter(tx => tx.type === 'debit')
    .forEach(tx => {
      const d = new Date(tx.date);
      const dayIndex = (d.getDate() + 6) % 7;
      totals[dayIndex] += tx.amount;
    });

    const max = Math.max(...totals, 1);

    this.bars = totals.map((amount, i) => ({
        label: this.DAY_LABELS[i],
        height: Math.round((amount / max) * 100),
        amount,
        isToday: i === todayIndex
    }));
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  }
}
