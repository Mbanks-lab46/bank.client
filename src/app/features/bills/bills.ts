import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SideBar } from '../../shared/components/side-bar/side-bar';

@Component({
  selector: 'app-bills',
  standalone: true,
  imports: [CommonModule, SideBar],
  templateUrl: './bills.html',
  styleUrl: './bills.scss',
})
export class Bills {}
