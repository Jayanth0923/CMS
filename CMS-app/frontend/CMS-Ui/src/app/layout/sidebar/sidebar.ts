import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { RoleService, UserRole } from '../../core/role.service';

interface NavItem { label: string; path: string; icon: string; }

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.sass'
})
export class Sidebar {
  readonly roles = inject(RoleService);
  readonly menuOpen = signal(false);
  private readonly router = inject(Router);

  readonly studentPages: NavItem[] = [
    { label: 'Overview', path: '/student/home', icon: 'home' },
    { label: 'My Profile', path: '/student/profile', icon: 'person' },
    { label: 'Attendance', path: '/student/attendance', icon: 'chart' },
    { label: 'Leave Records', path: '/student/leaves', icon: 'file' },
    { label: 'Results', path: '/student/results', icon: 'chart' },
    { label: 'Weekly Timetable', path: '/student/timetable', icon: 'calendar' },
    { label: 'Syllabus', path: '/student/syllabus', icon: 'book' },
    { label: 'Academic Calendar', path: '/student/calendar', icon: 'calendar' }
  ];

  readonly teacherPages: NavItem[] = [
    { label: 'Overview', path: '/teacher/home', icon: 'home' },
    { label: 'My Profile', path: '/teacher/profile', icon: 'person' },
    { label: 'My Timetable', path: '/teacher/timetable', icon: 'calendar' },
    { label: 'My Classes', path: '/teacher/classes', icon: 'users' },
    { label: 'Attendance', path: '/teacher/attendance', icon: 'chart' },
    { label: 'Leave Records', path: '/teacher/leaves', icon: 'file' },
    { label: 'Syllabus and Curriculum', path: '/teacher/syllabus', icon: 'book' },
    { label: 'Counselor Groups', path: '/teacher/counselors', icon: 'users' },
    { label: 'Class Period Log', path: '/teacher/period-log', icon: 'note' },
    { label: 'Tasks', path: '/teacher/tasks', icon: 'check' }
  ];

  get pages(): NavItem[] { return this.roles.role() === 'student' ? this.studentPages : this.teacherPages; }

  toggleMenu(): void { this.menuOpen.update(value => !value); }

  switchRole(role: UserRole): void {
    this.roles.setRole(role);
    this.menuOpen.set(false);
    void this.router.navigate([`/${role}/home`]);
  }

  closeMenuOnOutsideClick(event: MouseEvent): void {
    if (!(event.target as HTMLElement).closest('.role-switcher')) this.menuOpen.set(false);
  }
}
