# Campus CMS frontend

Angular 21 standalone frontend for the College Management System sample. Student is the default role. The role switcher currently previews Student and Teacher navigation only.

## Start locally

```powershell
npm install
npm start
```

Open `http://localhost:4200/`.

## Page file convention

Each standalone page component lives in its own folder and keeps its template and Sass beside its TypeScript:

```text
src/app/pages/profile/
  profile.ts
  profile.html
  profile.sass
```

Shared layout components live under `src/app/layout/`. The role state is in `src/app/core/role.service.ts`; route configuration is in `src/app/app.routes.ts`.

## Current scope

- Student and Teacher role layouts with a bottom role switcher.
- Student pages are read-only.
- Teacher pages show assigned-class oriented page structures.
- Pages display empty/sample states; the app has no college data, Google sign-in, API, or authorization backend connected.
- Java backend and SQL Server database are planned separately.

Build with `npm run build`.
