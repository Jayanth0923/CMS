import { Component } from '@angular/core';
import { ContentPage } from '../content-page/content-page';

@Component({
  selector: 'app-academic-calendar-page',
  imports: [ContentPage],
  templateUrl: './academic-calendar.html',
  styleUrl: './academic-calendar.sass'
})
export class AcademicCalendarPage {
  readonly title = 'Academic Calendar';
  readonly description = 'Review key dates for the academic year.';
}
