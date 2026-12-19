import { Component } from '@angular/core';
import { ContentPage } from '../content-page/content-page';

@Component({
  selector: 'app-timetable-page',
  imports: [ContentPage],
  templateUrl: './timetable.html',
  styleUrl: './timetable.sass'
})
export class TimetablePage {
  readonly title = 'Timetable';
  readonly description = 'Review the schedule for your classes or teaching assignments.';
}
