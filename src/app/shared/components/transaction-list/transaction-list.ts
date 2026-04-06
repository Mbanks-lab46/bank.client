import { Component, input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Transaction } from '../../../core/models/transaction';
import { CommonModule } from '@angular/common';

const CATEGORY_ICONS: Record<string, string> = {
  groceries: '🛒',
  dining: '🍽️',
  utilities: '⚡',
  rent: '🏠',
  entertainment: '🎵',
  travel: '✈️',
  healthcare: '🏥',
  shopping: '🛍️',
  income: '💼',
  transfer: '🔁',
  interest: '📈',
  fees: '📄',
  other: '💳'
}

const CATEGORY_COLORS: Record<string, string> = {
  groceries: 'rgba(239, 68,  68,  0.12)',
  dining: 'rgba(245, 158, 11,  0.12)',
  utilities: 'rgba(245, 158, 11,  0.12)',
  rent: 'rgba(239, 68,  68,  0.12)',
  entertainment: 'rgba(139, 92,  246, 0.12)',
  travel: 'rgba(37,  99,  235, 0.12)',
  healthcare: 'rgba(16,  185, 129, 0.12)',
  shopping: 'rgba(236, 72,  153, 0.12)',
  income: 'rgba(37,  99,  235, 0.12)',
  transfer: 'rgba(99,  179, 237, 0.12)',
  interest: 'rgba(16,  185, 129, 0.12)',
  fees: 'rgba(156, 163, 175, 0.12)',
  other: 'rgba(156, 163, 175, 0.12)'
};

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.scss',
})
export class TransactionList {
  transactions = input<Transaction[]>([]);
  private router = inject(Router);

  iconFor(transaction: Transaction): string {
    return transaction.iconEmoji ?? CATEGORY_ICONS[transaction.category] ?? '💳';
  }

  colorFor(transaction: Transaction): string {
    return CATEGORY_COLORS[transaction.category] ?? CATEGORY_COLORS['other'];
  }

  formateDate(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric'
    });
  }

  goToDetail(id: string): void {
    this.router.navigate(['/transactions', id]);
  }
}
