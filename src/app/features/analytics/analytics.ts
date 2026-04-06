import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SideBar } from '../../shared/components/side-bar/side-bar';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, SideBar],
  templateUrl: './analytics.html',
  styleUrl: './analytics.scss',
})
export class Analytics {}
