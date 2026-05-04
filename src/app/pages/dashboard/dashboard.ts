import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface StatCard {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  readonly stats: StatCard[] = [
    { label: 'Total Tasks', value: '24', change: '+3 this week', positive: true, color: 'bg-indigo-500' },
    { label: 'In Progress', value: '8', change: '+1 today', positive: true, color: 'bg-yellow-500' },
    { label: 'Completed', value: '13', change: '+5 this week', positive: true, color: 'bg-green-500' },
    { label: 'Overdue', value: '3', change: '-1 from last week', positive: true, color: 'bg-red-500' },
  ];
}
