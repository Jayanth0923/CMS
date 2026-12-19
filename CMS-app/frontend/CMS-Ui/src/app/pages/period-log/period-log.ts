import { Component } from '@angular/core';
import { ContentPage } from '../content-page/content-page';

@Component({
  selector: 'app-period-log-page',
  imports: [ContentPage],
  templateUrl: './period-log.html',
  styleUrl: './period-log.sass'
})
export class PeriodLogPage {
  readonly title = 'Class Period Log';
  readonly description = 'Record the topics covered during your teaching periods.';
}
