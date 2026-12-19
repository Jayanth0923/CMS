# Security Requirements

## Authentication

- Users must sign in with their individual college Google Workspace account (for example, `name@rmkcet.ac.in`).
- Use Google OpenID Connect for sign-in. Google handles the user's password and any additional verification.
- The CMS must never ask for or store a user's Google password.
- The backend must validate Google's sign-in tokens, including issuer, audience, expiry, and verified email status.
- Restrict access to the college's approved email domain. Domain membership proves the account domain, not the user's CMS role.
- Require multi-factor authentication (MFA) through the college's Google Workspace policy. The Workspace administrator should enforce MFA, especially for staff and privileged accounts. Google may offer authenticator apps, prompts, passkeys, or security keys depending on the organization's settings.
- Do not allow shared accounts. Each student, teacher, and staff member must use their own account. Google sign-in cannot distinguish another person using a borrowed account and password.

## User Accounts and Roles

- Link a CMS user record to Google's stable account identifier (`sub` claim), not only to the email address.
- Store the user's email, display name, account status, and role assignments in the CMS database.
- Roles and permissions are managed by an authorized CMS administrator; users cannot choose or change their own roles.
- A user may have multiple roles where needed, such as Teacher and Year Coordinator.
- Support the CMS roles: Student, Teacher, Year Coordinator, Placement Coordinator, HOD, Exam Cell, and COE.
- A college email address alone must never grant a privileged role.
- Administrators must be able to deactivate accounts and grant, change, or revoke roles. Deactivated accounts must be denied access.

## Authorization and Data Scope

- Enforce permissions on the backend for every protected operation. Hiding interface controls is not sufficient.
- Apply both role permissions and data-scope checks, including department, academic year, class, and assigned students where relevant.
- Students may access only their own records unless an explicitly approved permission grants otherwise.
- Teachers may access only the classes and students assigned to them.
- Grant each role only the access needed for its duties. Restrict sensitive capabilities such as result changes, student record edits, and role administration.

## Audit and Session Security

- Record role assignment changes and sensitive actions, including changes to marks, attendance, and student records. Audit entries should identify the actor, action, target, and time.
- Use secure, short-lived application sessions after Google sign-in. Protect session tokens in transit and avoid exposing them to client-side scripts where possible.
- Recheck account status and permissions on protected requests so that revoked access takes effect promptly.

## Operational Assumption

This design assumes the college email domain is managed by Google Workspace and the college authorizes the CMS to use Google sign-in. The Workspace administrator must configure the sign-in application and MFA policy.
