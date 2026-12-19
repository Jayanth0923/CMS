# Student Role: Page Structure and Requirements

## Purpose

Give each student a clear, mobile-friendly, read-only view of their own academic information. Staff members maintain the records; students cannot change attendance, leave records, results, timetable, syllabus, or profile data in the first version.

## Recommended navigation

```text
Sign in with Google
└── Student Home
    ├── My Profile
    ├── Attendance
    ├── Leave Records
    ├── Results
    ├── Weekly Timetable
    ├── Syllabus
    ├── Academic Calendar
    ├── Announcements                 [Recommended]
    └── Help and Contact              [Recommended]
```

## Page requirements

### 1. Student Home

- Show the student's name, register number, department, year, section, semester, and academic year.
- Show summary cards for current attendance, leaves recorded, latest published result, and today's/next class.
- Show important notices and upcoming academic dates when those features are available.
- Link to the detailed pages below.

### 2. My Profile

- Show the student's college identity and academic placement: name, register number, department, year, section, and current status.
- Keep it read-only in the first version. Provide a contact path to request correction of incorrect details rather than allowing direct edits.
- Do not display sensitive personal data unless the college has a clear need for it.

### 3. Attendance

- Show overall attendance percentage and subject-wise percentages for the selected semester.
- Show attended sessions and total conducted sessions, plus a dated attendance history if available.
- Clearly show the period covered and when the data was last updated.
- Read-only for students. Teachers or authorized staff enter/correct attendance.
- If a record looks wrong, show how to contact the relevant teacher or department; do not silently allow edits.

### 4. Leave Records

- Show total leaves recorded and a list of records with date(s), category/reason if approved for student viewing, and status/remarks where relevant.
- State that the records are entered by authorized staff and are read-only for students in this version.
- Distinguish a leave record from an application/request. Student leave applications are not included unless separately approved as a future feature.

### 5. Results

- Show only results officially published for that student.
- Group results by academic year, semester, and examination; show subject, marks/grade, and pass status according to college policy.
- Show publication date and a contact route for result queries.
- Do not show draft or unpublished marks.

### 6. Weekly Timetable

- Show the student's own class timetable by day and period, including subject, time, room, and teacher when available.
- Identify the active week and current semester. Make timetable changes or cancellations visible if the college maintains them.

### 7. Syllabus

- Show the syllabus applicable to the student's department, curriculum/regulation, year, and semester.
- Provide readable/downloadable documents where available and identify the version or academic year.

### 8. Academic Calendar

- Show semester dates, holidays, examination windows, result dates, and other college academic events.
- Identify the relevant academic year and provide a last-updated date.

### 9. Announcements — recommended addition

- Show official college and department announcements relevant to the student's department/year.
- Include a title, publishing office, date, relevance/expiry where available, and attachment links.
- Consider in-app notification badges for new or important notices. Start with viewing notices; notification delivery can be a later enhancement.

### 10. Help and Contact — recommended addition

- Give students a clear contact route for issues with attendance, leave records, results, timetable, or account access.
- Show the responsible office or staff contact for each issue type, if the college supplies those contacts.
- A structured ticket/request workflow can be added later; it is not required for the first read-only release.

## Shared layout and behavior

- Header: college name/logo, current academic year/semester, notifications (if enabled), and signed-in account menu.
- Navigation: simple menu with the pages above; keep it usable on phone screens.
- Every page must show which student's data is being viewed and the applicable semester/date range.
- Include loading, empty, and error states. Do not present missing data as zero or as a confirmed absence.
- Use clear labels, readable contrast, keyboard navigation, and accessible form/control labels.
- All student data queries must be scoped on the server to the authenticated student's own record. A student must not gain access to another student's record by changing an ID in a URL or request.

## Suggested priority

### First release

Student Home, My Profile (read-only), Attendance (read-only), Leave Records (read-only), Results (published only), Weekly Timetable, Syllabus, and Academic Calendar.

### Strong additions

Announcements and Help/Contact. These address the common student need to find timely updates and know where to get help, without changing the current read-only scope of academic records.

### Later, only if approved by the college

- Student leave request submission and status tracking.
- Requests to correct attendance or profile data.
- Exam timetable/admission card, course registration, fee statements/payments, transcripts, assignments, and placement services.
- Push/email notifications and calendar export.

These are common in some university portals, but they are not in the current basic requirements and involve additional workflows, data ownership, or integrations. Confirm them with the college before adding them to scope.

## Requirement analysis and decisions to confirm

1. What exactly counts as a "leave" for the displayed total, and which leave details may students see?
2. Is attendance shown as a single percentage, subject-wise percentages, or both? What is the calculation rule and date range?
3. Does "results" mean internal assessment, semester examination, or both? Which result states are visible?
4. Can students edit any profile/contact field, or must all corrections go through staff?
5. Should announcements be global, department-specific, year-specific, or all three?
6. Who is the contact owner for each correction/query type?
7. Which curriculum/regulation determines the student's syllabus?

## Reference examples

University portals commonly combine student timetables, attendance, grades/results, calendars, syllabi/course information, and announcements. Some also provide applications, fee services, transcripts, or student requests; treat those as optional scope until the college confirms ownership and process.

- [Flinders University Student Portal Overview Guide](https://www.flinders.edu.au/content/dam/documents/student-portal-project/student-portal-overview-guide.pdf) — examples include timetable/calendar, results, student details, and fee/enrolment reports.
- [APU Student Portal User Manual](https://en.apu.ac.jp/academic/assets/file/academic/studentportal/Student_Portal_User_Manual_E.pdf) — announcements, class updates, timetable, and applications.
- [King Khalid University Electronic Services](https://www.kku.edu.sa/en/e-services) — examples of attendance status, course schedules, and academic records.
- [W3C Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — reference for accessible web page design.
