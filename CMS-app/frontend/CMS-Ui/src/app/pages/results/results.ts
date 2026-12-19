import { Component } from '@angular/core';
import { ContentPage } from '../content-page/content-page';

@Component({
  selector: 'app-results-page',
  imports: [ContentPage],
  templateUrl: './results.html',
  styleUrl: './results.sass'
})
export class ResultsPage {
  readonly title = 'Results';
  readonly description = 'View examination results after they have been officially published.';
}
