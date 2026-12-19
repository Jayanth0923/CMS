import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Sidebar } from './layout/sidebar/sidebar';
import { RoleService } from './core/role.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.sass'
})
export class App {
  private readonly router = inject(Router);
  private readonly roles = inject(RoleService);

  constructor() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects;
        if (url.startsWith('/teacher/')) this.roles.setRole('teacher');
        else if (url.startsWith('/student/')) this.roles.setRole('student');
      }
    });
  }

  get roleLabel(): string { return this.roles.label; }
  get roleInitial(): string { return this.roles.initial; }
  get pageTitle(): string {
    const segment = this.router.url.split('/').filter(Boolean).at(-1) ?? 'home';
    const titles: Record<string, string> = {
      home: 'Overview', profile: 'My Profile', attendance: 'Attendance', leaves: 'Leave Records',
      results: 'Results', timetable: 'Timetable', syllabus: 'Syllabus', calendar: 'Academic Calendar',
      classes: 'My Classes', counselors: 'Counselor Groups', 'period-log': 'Class Period Log', tasks: 'Tasks'
    };
    return titles[segment] ?? 'Overview';
  }
}
