import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaction, TransactionPage, TransactionFilter } from '../models/transaction';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private readonly http = inject(HttpClient);
  private readonly API = `${environment.apiUrl}/transactions`;

  getRecent(limit: number = 10): Observable<Transaction[]> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<Transaction[]>(`${this.API}/recent`, { params });
  }

  getAll(filter: TransactionFilter): Observable<TransactionPage> {
    let params = new HttpParams();
    Object.entries(filter).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, value.toString());
      }
    });
    return this.http.get<TransactionPage>(this.API, { params});
  }

  getById(id: string): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.API}/${id}`);
  }

  exportCsv(filter: TransactionFilter): Observable<Blob> {
    let params = new HttpParams();
    Object.entries(filter).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, value.toString());
      }
    });
    return this.http.get(`${this.API}/export`, { params, responseType: 'blob'});
  }
}
