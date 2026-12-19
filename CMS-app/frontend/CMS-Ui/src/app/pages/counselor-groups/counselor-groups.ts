import { Component } from '@angular/core';
import { ContentPage } from '../content-page/content-page';

@Component({
  selector: 'app-counselor-groups-page',
  imports: [ContentPage],
  templateUrl: './counselor-groups.html',
  styleUrl: './counselor-groups.sass'
})
export class CounselorGroupsPage {
  readonly title = 'Counselor Groups';
  readonly description = 'View student groups assigned to you for counseling.';
}
