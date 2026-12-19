import { Component } from '@angular/core';
import { ContentPage } from '../content-page/content-page';

@Component({
  selector: 'app-attendance-page',
  imports: [ContentPage],
  templateUrl: './attendance.html',
  styleUrl: './attendance.sass'
})
export class AttendancePage {
  readonly title = 'Attendance';
  readonly description = 'Review subject attendance as a student, or work with sessions for assigned classes as a teacher.';
}
