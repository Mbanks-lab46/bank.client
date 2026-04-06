import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay, tap } from 'rxjs';
import { Account, AccountMetrics } from '../models/account';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private readonly API = `${environment.apiUrl}/accounts`;
  private accountsCache$: Observable<Account[]> | null = null; // Cache accounts for the session to avoid redundant API calls
  private readonly http = inject(HttpClient);

  getAccounts(): Observable<Account[]> {
    if (!this.accountsCache$) {
      this.accountsCache$ = this.http.get<Account[]>(this.API).pipe(
        shareReplay(1)
      );
    }
    return this.accountsCache$;
  }

  getAccount(id: string): Observable<Account> {
    return this.http.get<Account>(`${this.API}/${id}`);
  }

  getMetrics(): Observable<AccountMetrics> {
    return this.http.get<AccountMetrics>(`${this.API}/metrics`);
  }

  /** Call after any mutation that changes balances */
  invalidateCache(): void {
    this.accountsCache$ = null;
  }

}
