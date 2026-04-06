import { Component, OnInit, inject } from '@angular/core';
import { AccountService } from '../../core/services/account.service';
import { TransactionService } from '../../core/services/transaction.service';
import { Account } from '../../core/models/account';
import { Transaction } from '../../core/models/transaction';
import { forkJoin } from 'rxjs';
import { RouterLink } from '@angular/router';
import { SideBar } from '../../shared/components/side-bar/side-bar';
import { MetricCard } from '../../shared/components/metric-card/metric-card';
import { CommonModule } from '@angular/common';
import { TransactionList } from "../../shared/components/transaction-list/transaction-list";
import { QuickActions } from "../../shared/components/quick-actions/quick-actions";
import { SpendChart } from "../../shared/components/spend-chart/spend-chart";
import { SkeletonLoader } from '../../shared/components/skeleton-loader/skeleton-loader';
import { AccountCard } from '../../shared/components/account-card/account-card';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, SideBar, MetricCard, CommonModule, AccountCard,
  TransactionList, QuickActions, SpendChart, SkeletonLoader, Icon],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private accountService = inject(AccountService);
  private transactionService = inject(TransactionService);
  accounts: Account[] = [];
  recentTransactions: Transaction[] = [];
  isLoading = true;
  greeting = '';
  metrics: any = {
    monthlyIncome: 0,
    monthlySpending: 0,
    netWorth: 0,
    creditScore: 0
  };

  ngOnInit(): void {
    this.setGreeting();
    forkJoin({
      accounts: this.accountService.getAccounts(),
      transactions: this.transactionService.getRecent(5),
      metrics: this.accountService.getMetrics()
    }).subscribe({
      next: ({ accounts, transactions, metrics }) => {
        this.accounts = accounts;
        this.recentTransactions = transactions;
        this.metrics = metrics;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  private setGreeting(): void { 
    const hour = new Date().getHours();
    if (hour < 12) {
      this.greeting = 'Good morning';
    } else if (hour < 17) {
      this.greeting = 'Good afternoon';
    } else {
      this.greeting = 'Good evening';
    }
  }

  get today(): string {
    return new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }
}
