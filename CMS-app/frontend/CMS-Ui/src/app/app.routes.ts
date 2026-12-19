import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Profile } from './pages/profile/profile';
import { AttendancePage } from './pages/attendance/attendance';
import { LeavesPage } from './pages/leaves/leaves';
import { ResultsPage } from './pages/results/results';
import { TimetablePage } from './pages/timetable/timetable';
import { SyllabusPage } from './pages/syllabus/syllabus';
import { AcademicCalendarPage } from './pages/academic-calendar/academic-calendar';
import { ClassesPage } from './pages/classes/classes';
import { CounselorGroupsPage } from './pages/counselor-groups/counselor-groups';
import { PeriodLogPage } from './pages/period-log/period-log';
import { TasksPage } from './pages/tasks/tasks';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'student/home' },
  { path: 'student/home', component: Dashboard },
  { path: 'teacher/home', component: Dashboard },
  { path: 'student/profile', component: Profile },
  { path: 'teacher/profile', component: Profile },
  { path: 'student/attendance', component: AttendancePage },
  { path: 'teacher/attendance', component: AttendancePage },
  { path: 'student/leaves', component: LeavesPage },
  { path: 'teacher/leaves', component: LeavesPage },
  { path: 'student/results', component: ResultsPage },
  { path: 'student/timetable', component: TimetablePage },
  { path: 'teacher/timetable', component: TimetablePage },
  { path: 'student/syllabus', component: SyllabusPage },
  { path: 'teacher/syllabus', component: SyllabusPage },
  { path: 'student/calendar', component: AcademicCalendarPage },
  { path: 'teacher/classes', component: ClassesPage },
  { path: 'teacher/counselors', component: CounselorGroupsPage },
  { path: 'teacher/period-log', component: PeriodLogPage },
  { path: 'teacher/tasks', component: TasksPage },
  { path: '**', redirectTo: 'student/home' }
];
