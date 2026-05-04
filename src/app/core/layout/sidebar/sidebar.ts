import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavItem } from '../../../shared/models/nav-item.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
})
export class SidebarComponent {
  open = input<boolean>(false);
  close = output<void>();

  readonly navItems: NavItem[] = [
    { label: 'Dashboard', path: '/dashboard', icon: 'home' },
    { label: 'Tasks', path: '/tasks', icon: 'check', badge: 5 },
    { label: 'Projects', path: '/projects', icon: 'folder' },
    { label: 'Calendar', path: '/calendar', icon: 'calendar' },
    { label: 'Settings', path: '/settings', icon: 'settings' },
  ];
}
