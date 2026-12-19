import { Component, inject, input } from '@angular/core';
import { RoleService } from '../../core/role.service';

@Component({
  selector: 'app-content-page',
  templateUrl: './content-page.html',
  styleUrl: './content-page.sass'
})
export class ContentPage {
  readonly roles = inject(RoleService);
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly mode = input('read');

  get columns(): string[] {
    const key = this.title().toLowerCase();
    if (key.includes('attendance')) return this.roles.role() === 'student' ? ['Subject', 'Sessions attended', 'Sessions held', 'Attendance'] : ['Student', 'Register number', 'Attendance status'];
    if (key.includes('leave')) return ['Date', 'Category', 'Status', 'Recorded by'];
    if (key.includes('result')) return ['Examination', 'Subject', 'Marks or grade', 'Status', 'Published'];
    if (key.includes('timetable')) return ['Day', 'Time', 'Subject', 'Class', 'Room'];
    if (key.includes('calendar')) return ['Date', 'Event', 'Details'];
    if (key.includes('classes')) return ['Class', 'Subject', 'Year', 'Section', 'Roster'];
    if (key.includes('counselor')) return ['Group', 'Assigned students', 'Last follow-up'];
    if (key.includes('task')) return ['Task', 'Due date', 'Class or subject', 'Status'];
    return ['Academic year', 'Semester', 'Details'];
  }

  get emptyMessage(): string {
    if (this.roles.role() === 'student') return 'Your records will appear here when they are available in the college system.';
    if (this.title().toLowerCase().includes('attendance')) return 'Choose an assigned class and session to view or record attendance.';
    return 'Information will appear here when it is available in the college system.';
  }
}
