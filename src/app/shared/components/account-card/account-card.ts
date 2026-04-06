import { Component, input } from '@angular/core';
import { Account } from '../../../core/models/account';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-account-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './account-card.html',
  styleUrl: './account-card.scss',
})
export class AccountCard {
  account = input.required<Account>();

  get badgeLabel(): string {
    switch (this.account()?.type) {
      case 'savings': return 'badge-green';
      case 'credit': return 'badge-amber';
      default: return 'badge-blue';
    }
  }

  get badgeClass(): string {
    switch (this.account()?.type) {
      case 'savings': return `${this.account()?.apy?.toFixed(2)}% APY`;
      case 'credit': return `Due ${this.formatDueDate()}`;
      default: return 'Active';
    }
  }

  private formatDueDate(): string {
    const dateValue = this.account()?.dueDate;
    if (!dateValue) return '';
    return new Date(dateValue).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric'
    });
  }
}
