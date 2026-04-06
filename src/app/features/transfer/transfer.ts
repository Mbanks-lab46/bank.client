import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SideBar } from '../../shared/components/side-bar/side-bar';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [CommonModule, SideBar],
  templateUrl: './transfer.html',
  styleUrl: './transfer.scss',
})
export class Transfer {}
