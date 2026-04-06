import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SideBar } from '../../shared/components/side-bar/side-bar';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, SideBar],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings {}
