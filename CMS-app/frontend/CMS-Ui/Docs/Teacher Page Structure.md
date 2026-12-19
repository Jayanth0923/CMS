# Teacher Role: Page Structure and Requirements

## Purpose

Give teachers a workspace for their own profile and timetable, assigned classes and students, attendance, leave records, syllabus/curriculum, counselor groups, class notes, and to-do tasks. Teachers should only access students and classes assigned to them, unless an additional authorized responsibility is explicitly assigned.

## Recommended navigation

```text
Sign in with Google
└── Teacher Home
    ├── My Profile
    ├── My Timetable
    ├── My Classes and Students
    ├── Attendance
    ├── Leave Records
    ├── Syllabus and Curriculum
    ├── Counselor Groups
    ├── Class Notes / Period Log
    ├── Tasks
    └── Help and Notices               [Recommended]
```

## Page requirements

### 1. Teacher Home

- Show teacher name, department, current academic year/semester, and today's timetable.
- Show quick links to assigned classes, attendance tasks, leave records, counselor groups, and pending to-do items.
- Surface relevant department notices when available.

### 2. My Profile

- Show the teacher's name, staff identifier, department, designation, and contact information approved for display.
- Keep identity and employment fields read-only unless the college explicitly allows updates. Provide a contact path to request a correction.

### 3. My Timetable

- Show the teacher's weekly timetable by day and period, including subject, class/year/section, time, room, and semester where available.
- Make changes, cancellations, or substituted classes visible if maintained by the college.
- Allow filtering by day or week.

### 4. My Classes and Students

- List only classes and sections assigned to the signed-in teacher.
- Show the roster for an assigned class, with only the student fields needed for teaching.
- Allow searching/filtering within the teacher's assigned roster.
- Do not allow a teacher to open unrelated departments, classes, or student records by changing a URL or request parameter.

### 5. Attendance

- Let the teacher select an assigned class, subject, date, and period/session before recording attendance.
- Show the roster and current attendance status for that session. Provide clear Present/Absent/Late or college-approved statuses.
- Save the teacher identity, class, subject, date/session, timestamp, and any later correction history.
- Show a confirmation before final submission and a clear saved/failed status afterward.
- Allow corrections only within a college-defined time window or through an approved correction workflow; log who changed what and when.
- Show student attendance summaries only for the teacher's assigned subjects/classes, where authorized.

### 6. Leave Records

- Show leave records for students in classes the teacher is authorized to view, according to the college's policy.
- If teachers record leave, provide a form with student, date range, category/reason fields approved by the college, and notes.
- Clearly distinguish recording leave information from approving a leave application. The basic requirements do not yet define a student leave-application or approval workflow.
- Restrict sensitive reason/document details to authorized roles; show only the minimum necessary information.
- Keep a history of additions and corrections.

### 7. Syllabus and Curriculum

- Show the syllabus and curriculum for the teacher's assigned department, year, subject, and academic regulation/version.
- Allow authorized teachers to view and download materials.
- If teachers may update syllabus progress or upload documents, define who can edit, who approves publication, and what students can see. Do not assume all teachers can edit the official curriculum.

### 8. Counselor Groups

- List only counselor/student groups assigned to the teacher.
- Show student information needed for counseling and the latest approved follow-up status.
- If counseling notes are stored, restrict them to authorized counselors and define retention/privacy rules; these notes should not automatically be visible to all teachers or students.

### 9. Class Notes / Period Log

- Let a teacher record what was covered in a class period, linked to class, subject, date, and period.
- Include a short topic/coverage note and optional follow-up or homework field if the college wants it.
- Let teachers review and correct their own entries, with an audit history for changes.
- Decide whether students can view these notes; the current requirements only say teachers should record them.

### 10. Tasks

- Let teachers create and manage their own to-do items with title, due date, status, and optional class/subject association.
- Keep personal tasks private to the teacher unless shared-task behavior is explicitly requested.
- Distinguish teacher reminders from student assignments; assignment management is not currently specified.

### 11. Help and Notices — recommended addition

- Show relevant department notices and a contact route for timetable, roster, attendance, and account issues.
- Provide a clear path to request correction of class assignments or student roster data.

## Shared layout and behavior

- Header: college name/logo, current academic year/semester, notices (if enabled), and signed-in account menu.
- Navigation should work on phone and desktop screens.
- Every action page must clearly show the selected class, subject, date, and period to reduce accidental updates to the wrong group.
- Include loading, empty, success, and error states. Require confirmation for bulk attendance submission and other impactful changes.
- Validate required fields and prevent duplicate attendance records for the same class/session unless the system explicitly supports revisions.
- Enforce permissions on the backend for every read and write. Scope data by teacher assignment, department, class, year, or counselor assignment as applicable.
- Log sensitive changes, especially attendance, leave information, roster/profile corrections, and official syllabus changes.

## Suggested priority

### First release

Teacher Home, My Profile, My Timetable, assigned Classes and Students, Attendance, view of applicable Syllabus/Curriculum, and teacher Tasks.

### Confirm before implementation

Leave record creation/approval, Counselor Groups and private notes, Class Notes visibility to students, and editing/publishing official curriculum. These need clear ownership, access rules, and workflows.

## Requirement analysis and decisions to confirm

1. Which teachers can record attendance for which class, subject, and session? Is there a submission deadline?
2. Can teachers correct submitted attendance directly? Who approves late corrections, and how long is the correction window?
3. Does "Teachers attend (only for teachers)" mean teachers can view their own attendance, enter it, or both? Who records it?
4. Are leave entries recorded by teachers, approved by teachers, or both? Which role is the final approver?
5. Can a teacher view a student's overall attendance or only attendance for their own subject/class?
6. Are counselor groups separate assignments? Who assigns counselors and what can they see?
7. Are counseling notes required? If yes, which roles can view them and how long are they retained?
8. Should class period notes be visible to students, coordinators, or only the teacher?
9. Can teachers edit syllabus/curriculum, or only view it and record teaching progress?
10. Are to-do items private reminders, shared staff tasks, or student assignments?

## Reference examples

- [APU Student Portal User Manual](https://en.apu.ac.jp/academic/assets/file/academic/studentportal/Student_Portal_User_Manual_E.pdf) — example of timetable and class announcements/updates.
- [King Khalid University Electronic Services](https://www.kku.edu.sa/en/e-services) — examples of faculty and student attendance/course schedule services.
- [W3C Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — reference for accessible web page design.
