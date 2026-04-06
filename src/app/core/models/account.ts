export type AccountType = 'checking' | 'savings' | 'credit';
export type AccountStatus = 'active' | 'closed' | 'frozen';

export interface Account {
    id: number;
    type: AccountType;
    nickname: string;
    maskedNumber: string;
    balance: number;
    availableBalance: number;
    currency: string;
    status: AccountStatus;
    openedDate: Date;
    apy?: number; // For savings accounts
    creditLimit?: number; // For credit accounts
    dueDate?: string; // For credit accounts
    minimumPayment?: number; // For credit accounts
}

export interface AccountMetrics {
    monthlyIncome: number;
    monthlySpending: number;
    netWorth: number;
    creditScore: number;
    incomeChangePercent: number;
    spendingChangePercent: number;
    netWorthChangePercent: number;
    creditScoreChangePts: number;
}