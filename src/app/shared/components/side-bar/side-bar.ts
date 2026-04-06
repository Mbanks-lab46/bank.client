import { Component, inject, Signal } from '@angular/core';
import { Router, RouterLink, isActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Icon } from "../icon/icon";

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

interface NavSection { 
  label: string;
  items: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, Icon],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.scss',
})
export class SideBar {
  private router = inject(Router);
  private authService = inject(AuthService);
  size: number = 20;
  navSections: NavSection[] = [
    {
      label: 'Main',
      items: [
        { label: 'Dashboard', route: '/dashboard', icon: 'grid' },
        { label: 'Transactions', route: '/transactions', icon: 'list' },
        { label: 'Accounts', route: '/accounts', icon: 'layers' },
      ]
    },
    {
      label: 'Payments',
      items: [
        { label: 'Pay Bills', route: '/bills', icon: 'credit-card' },
        { label: 'Transfer', route: '/transfer', icon: 'arrow-right' },
        { label: 'Deposit', route: '/deposit', icon: 'plus-circle' },
      ]
    },
    {
      label: 'Tools',
      items: [
        { label: 'Analytics', route: '/analytics', icon: 'bar-chart' },
        { label: 'Settings', route: '/settings', icon: 'settings' },
      ]
    }
  ];

  userName = 'John Doe';
  userInitials = 'JD';
  userTier = 'Premium member';

  isActive(route: string): Signal<boolean> {
    return isActive( 
      route, 
      this.router,
      { 
        paths: 'exact', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' 
      }
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
