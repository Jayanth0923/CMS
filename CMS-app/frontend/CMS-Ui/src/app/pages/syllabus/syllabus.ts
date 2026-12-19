import { Component } from '@angular/core';
import { ContentPage } from '../content-page/content-page';

@Component({
  selector: 'app-syllabus-page',
  imports: [ContentPage],
  templateUrl: './syllabus.html',
  styleUrl: './syllabus.sass'
})
export class SyllabusPage {
  readonly title = 'Syllabus';
  readonly description = 'View syllabus information for the applicable department, year, semester, and curriculum.';
}
