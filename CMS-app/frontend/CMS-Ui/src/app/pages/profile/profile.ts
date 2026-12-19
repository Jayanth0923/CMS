import { Component, inject } from '@angular/core';
import { RoleService } from '../../core/role.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrl: './profile.sass'
})
export class Profile {
  readonly roles = inject(RoleService);
}
