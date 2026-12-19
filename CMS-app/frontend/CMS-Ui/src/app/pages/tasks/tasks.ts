import { Component } from '@angular/core';
import { ContentPage } from '../content-page/content-page';

@Component({
  selector: 'app-tasks-page',
  imports: [ContentPage],
  templateUrl: './tasks.html',
  styleUrl: './tasks.sass'
})
export class TasksPage {
  readonly title = 'Tasks';
  readonly description = 'Keep track of teaching and administrative to-do items.';
}
