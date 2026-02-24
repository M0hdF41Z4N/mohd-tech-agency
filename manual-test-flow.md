# Comprehensive Manual Test Flow

This document details the manual steps required to fully test the platform's functionality based on the core features requirements.

## 1. Authentication & User Provisioning

### 1.1 First Admin Setup & Login
- [ * ] Attempt to login with the pre-seeded administrative user credentials.
- [ * ] Verify successful login and redaction to the Admin Portal dashboard.

### 1.2 Invalid Login Handling
- [ * ] Attempt login with incorrect passwords and non-existent emails.
- [ * ] Verify appropriate error messages appear and access is denied.

### 1.3 User Creation (Admin only)
- [ * ] As an Admin, navigate to user management.
- [ * ] Create a new Employee user. Verify success message.
- [ * ] Create a new Client user/company. Verify success message.
- [ * ] Logout as Admin.
- [ * ] Login as the newly created Employee and verify redirection to the Employee Portal.
- [ * ] Logout as Employee.
- [ * ] Login as the newly created Client and verify redirection to the Client Portal.

### 1.4 Access Control
- [ * ] As an Employee, attempt to forcefully navigate to Admin-only URLs (e.g., `/admin/users`).
- [ * ] Verify the system blocks access and returns an unauthorized error or redirects.
- [ * ] As a Client, attempt to navigate to Employee or Admin URLs.
- [ * ] Verify access is blocked.

---

## 2. Core Operational Flows

### 2.1 Service Management (Admin)
- [ * ] Log in as Admin.
- [ * ] Create multiple services. Ensure they appear in the system correctly.
- [ * ] Edit and delete a service. Verify updates reflect correctly.

### 2.2 Service Request Flow (Client -> Admin -> Project)
- [ * ] Log in as a Client.
- [ * ] Navigate to the "Request New Service" section.
- [ * ] Select a service from the available list created by the Admin, fill required details, and submit.
- [ * ] Verify the service request appears in the Client's list as "Pending" or similar.
- [ * ] Log in as Admin.
- [ * ] Go to Service Requests and locate the Client's request.
- [ * ] Approve the service request.
- [ * ] Verify the system creates a corresponding "Project" from this approved request.

### 2.3 Project Management & Assignment (Admin -> Employee)
- [ * ] As Admin, view the newly created project.
- [ * ] Assign multiple Employees to the project.
- [ * ] Verify the Employees are listed under the project's assigned personnel.
- [ * ] Unassign one Employee and verify the change.

### 2.4 Project Execution (Employee)
- [ * ] Log in as one of the assigned Employees.
- [ * ] Verify the project appears in the "Assigned Projects" list.
- [ * ] Update the status of the project (e.g., from "Not Started" to "In Progress").
- [ * ] Verify the status update is saved.
- [ * ] Attempt to unassign yourself from the project (there should be no UI option to do this, and forced API calls should fail).

### 2.5 Project Visibility (Client)
- [ * ] Log in as the Client who requested the service.
- [ * ] View projects list and verify the project appears with the correct status updated by the Employee.
- [ * ] Verify Client cannot edit the project status or assign/unassign employees.

---

## 3. Messaging Flow

### 3.1 Admin ↔ Employee
- [ * ] As Admin, send a message to an Employee.
- [ * ] Log in as that Employee and verify the message is received.
- [ * ] As Employee, reply to the Admin.
- [ * ] Log in as Admin and verify the reply is received.

### 3.2 Admin ↔ Client
- [ * ] As Admin, send a message to a Client.
- [ * ] Log in as the Client and verify the message is received.
- [ * ] As Client, reply to the Admin.
- [ * ] Log in as Admin and verify the reply is received.

### 3.3 Employee ↔ Client
- [ * ] As an Employee assigned to a project, send a message to the Client associated with that project.
- [ * ] Log in as the Client and verify the message is received.
- [ * ] As the Client, reply to the Employee.
- [ * ] Log in as Employee and verify the reply is received.

---

## 4. Profile Management

### 4.1 Admin Profile
- [ * ] As Admin, edit your profile (e.g., name, contact details).
- [ * ] Verify changes are saved and persist across logins.

### 4.2 Employee Profile
- [ * ] As Employee, edit your profile.
- [ * ] Verify changes are saved.

### 4.3 Client Profile
- [ * ] As Client, edit your profile.
- [ * ] Verify changes are saved.

---

## 5. Dashboard & Analytics

### 5.1 Admin Dashboard Stats
- [ * ] As Admin, view the dashboard.
- [ * ] Verify that statistics (number of users, projects, service requests) accurately reflect the data generated in the previous steps.
