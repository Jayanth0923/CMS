import { Component, inject } from '@angular/core';
import { RoleService } from '../../core/role.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.sass'
})
export class Dashboard {
  readonly roles = inject(RoleService);
}
