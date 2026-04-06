import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SideBar } from '../../shared/components/side-bar/side-bar';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule, SideBar],
  templateUrl: './accounts.html',
  styleUrl: './accounts.scss',
})
export class Accounts {}
