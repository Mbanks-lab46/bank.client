import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SideBar } from '../../shared/components/side-bar/side-bar';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, SideBar],
  templateUrl: './transactions.html',
  styleUrl: './transactions.scss',
})
export class Transactions {}
