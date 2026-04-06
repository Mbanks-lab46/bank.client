export type TransactionType = 'debit' | 'credit';

export type TransactionCategory = 
    | 'groceries'
    | 'utilities'
    | 'entertainment'
    | 'rent'
    | 'dining'
    | 'travel'
    | 'healthcare'
    | 'income'
    | 'transfer'
    | 'interest'
    | 'fees'
    | 'shopping'
    | 'travel'
    | 'other';

export interface Transaction { 
    id: string;
    accountId: string;
    description: string;
    category: TransactionCategory;
    amount: number;
    date: string;
    pending: boolean;
    type: TransactionType;
    merchant?: string;
    iconEmoji?: string;
    referenceNumber?: string;
    notes?: string;
}

export interface TransactionPage {
    items: Transaction[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export interface TransactionFilter {
    accountId?: string;
    startDate?: string;
    endDate?: string;
    category?: TransactionCategory;
    type?: TransactionType;
    minAmount?: number;
    maxAmount?: number;
    searchTerm?: string;
    page?: number;
    pageSize?: number;
}