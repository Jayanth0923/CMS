import { Injectable, signal } from '@angular/core';

export type UserRole = 'student' | 'teacher';

@Injectable({ providedIn: 'root' })
export class RoleService {
  readonly role = signal<UserRole>('student');

  setRole(role: UserRole): void {
    this.role.set(role);
  }

  get label(): string {
    return this.role() === 'student' ? 'Student' : 'Teacher';
  }

  get initial(): string {
    return this.role() === 'student' ? 'S' : 'T';
  }
}
