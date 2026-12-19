import { Component } from '@angular/core';
import { ContentPage } from '../content-page/content-page';

@Component({
  selector: 'app-classes-page',
  imports: [ContentPage],
  templateUrl: './classes.html',
  styleUrl: './classes.sass'
})
export class ClassesPage {
  readonly title = 'My Classes';
  readonly description = 'View the classes and student rosters assigned to you.';
}
