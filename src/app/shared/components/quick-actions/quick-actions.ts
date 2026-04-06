import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from "../icon/icon";

interface QuickAction {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [Icon],
  templateUrl: './quick-actions.html',
  styleUrl: './quick-actions.scss',
})
export class QuickActions {
  private router = inject(Router);
  actions: QuickAction[] = [
    { label: 'Transfer',    icon: 'arrow-right',  route: '/transfer'    },
    { label: 'Pay Bill',    icon: 'credit-card',  route: '/bills'       },
    { label: 'Deposit',     icon: 'plus-circle',  route: '/deposit'     },
    { label: 'Statements',  icon: 'flag',         route: '/statements'  }
  ];

  navigate(route: string) {
    this.router.navigate([route]);
  }
}
