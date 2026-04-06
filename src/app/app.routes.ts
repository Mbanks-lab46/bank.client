import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./features/auth/pages/login/login').then(m => m.Login)
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard').then(m => m.Dashboard),
    canActivate: [authGuard]
  },
  {
    path: 'transactions',
    loadComponent: () =>
      import('./features/transactions/transactions').then(m => m.Transactions),
    canActivate: [authGuard]
  },
  {
    path: 'transactions/:id',
    loadComponent: () =>
      import('./features/transaction-detail/transaction-detail').then(m => m.TransactionDetail),
    canActivate: [authGuard]
  },
  {
    path: 'transfer',
    loadComponent: () =>
      import('./features/transfer/transfer').then(m => m.Transfer),
    canActivate: [authGuard]
  },
  {
    path: 'bills',
    loadComponent: () =>
      import('./features/bills/bills').then(m => m.Bills),
    canActivate: [authGuard]
  },
  {
    path: 'accounts',
    loadComponent: () =>
      import('./features/accounts/accounts').then(m => m.Accounts),
    canActivate: [authGuard]
  },
  {
    path: 'deposit',
    loadComponent: () =>
      import('./features/deposit/deposit').then(m => m.Deposit),
    canActivate: [authGuard]
  },
  {
    path: 'analytics',
    loadComponent: () =>
      import('./features/analytics/analytics').then(m => m.Analytics),
    canActivate: [authGuard]
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./features/settings/settings').then(m => m.Settings),
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];