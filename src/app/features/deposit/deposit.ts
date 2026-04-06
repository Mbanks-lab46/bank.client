import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SideBar } from '../../shared/components/side-bar/side-bar';

@Component({
  selector: 'app-deposit',
  standalone: true,
  imports: [CommonModule, SideBar],
  templateUrl: './deposit.html',
  styleUrl: './deposit.scss',
})
export class Deposit {}
