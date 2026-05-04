import { Component, inject, input, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavItem } from '../../../shared/models/nav-item.model';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class HeaderComponent {
  protected theme = inject(ThemeService);

  sidebarOpen = input<boolean>(false);
  toggleSidebar = output<void>();
  toggleNav = output<void>();
  closeNav = output<void>();

  protected navOpen = signal(false);

  readonly navItems: NavItem[] = [
    { label: 'Dashboard', path: '/dashboard', icon: 'home' },
    { label: 'Tasks', path: '/tasks', icon: 'check', badge: 5 },
    { label: 'Projects', path: '/projects', icon: 'folder' },
    { label: 'Calendar', path: '/calendar', icon: 'calendar' },
    { label: 'Settings', path: '/settings', icon: 'settings' },
  ];

  protected openMobileNav() {
    this.navOpen.set(true);
    this.toggleNav.emit();
  }

  protected closeMobileNav() {
    this.navOpen.set(false);
    this.closeNav.emit();
  }
}
