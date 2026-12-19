import { Component } from '@angular/core';
import { ContentPage } from '../content-page/content-page';

@Component({
  selector: 'app-leaves-page',
  imports: [ContentPage],
  templateUrl: './leaves.html',
  styleUrl: './leaves.sass'
})
export class LeavesPage {
  readonly title = 'Leave Records';
  readonly description = 'Review leave entries recorded by authorized staff.';
}
