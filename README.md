# Mohd Tech Agency - Management Portal

A comprehensive Management Portal for agencies to manage clients, employees, services, and projects. Built with a focus on premium UI/UX inspired by Jira, featuring a custom modal system and real-time messaging capabilities.

## 🚀 Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS 4, Lucide React (Icons), React Hot Toast.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JSON Web Tokens (JWT).
- **Deployment**: Prepared for Vercel (Frontend) and Render (Backend).

## ✨ Key Features

- **Multi-role Authentication**: Admin, Employee, and Client dashboards.
- **Project Management**: Track project status, assigned employees, and client details.
- **Service Requests**: Clients can request services; Admins can approve/reject and convert them into projects.
- **Messaging System**: Messaging with role-based access control (Employees/Clients restricted to shared projects).
- **Premium UI**: Custom-built Jira-style components for a consistent experience.
- **Responsive Design**: Fully responsive layout with a sleek glassmorphism aesthetic.

---

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v20+)
- MongoDB (Local or Atlas)
- npm or yarn

### 1. Clone the repository
```bash
git clone <repository-url>
cd "mohd-tech-agency"
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/management-portal
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```
Create a `.env` file in the `frontend` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Database Setup & Seeding
To populate the database with sample data (Services, Users, Projects, Messages):
```bash
cd ../backend
npm run seed # for generateing super admin
or
node src/seed-sample-data.js # for seeding sample data
```

### 5. Running the Application
**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

---

## 🔐 Test Login Credentials
*Password for all accounts: `Password123!`*

| Role | Email | Best For Testing |
| :--- | :--- | :--- |
| **Admin** | `admin@mohd.tech` | Full system control, approving requests. |
| **Employee** | `sarah@mohd.tech` | Project tracking, messaging clients. |
| **Client** | `john@acmecorp.com` | Requesting services, project overview. |

---

## 📸 Screenshots
- **Dashboard**: 
<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 39 02 AM" src="https://github.com/user-attachments/assets/c56a9ec1-f904-4cd5-bb7d-780be2c4cd02" />

<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 39 20 AM" src="https://github.com/user-attachments/assets/2bfabd8f-a2a7-4725-9cc9-5acf3eac085d" />

<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 39 27 AM" src="https://github.com/user-attachments/assets/0af6be8c-874f-4e84-b6ea-347ac2dc3bc0" />

<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 39 44 AM" src="https://github.com/user-attachments/assets/be6ec767-2f0c-42f5-af2d-49ea134908af" />

- **Project Management**:
<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 39 54 AM" src="https://github.com/user-attachments/assets/bdce39c3-55ab-4137-9c8a-9d06bf4287cd" />


<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 40 01 AM" src="https://github.com/user-attachments/assets/9be26dfb-a9ea-41be-a42d-f3a6d9192ec2" />

- **Messaging System**:
<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 40 12 AM" src="https://github.com/user-attachments/assets/b864d88e-a299-4592-80e6-bdab1f6bb3e8" />

<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 40 27 AM" src="https://github.com/user-attachments/assets/61e60aa0-a343-4229-9c45-e4005be54515" />

<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 40 42 AM" src="https://github.com/user-attachments/assets/fee53088-840d-4398-823c-04a69f47b4ac" />

<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 41 01 AM" src="https://github.com/user-attachments/assets/ca860db4-25e5-48cd-8af3-173a1bb3aba4" />

<img width="1440" height="900" alt="Screenshot 2026-02-24 at 10 41 08 AM" src="https://github.com/user-attachments/assets/5b2fda69-ad58-41ee-bd43-bdd58ea67a9f" />



## 📈 (Future Scope)

- [ ] **Seach in message**: Better messages Search (including conversations and profile) like in whatsApp.
- [ ] **Remove Deleting Anomalies**: Handling data deletion in better way.

### Backend & Infrastructure
- [ ] **Automated Tests**: Expand the existing Jest suite to cover edge cases in messaging rules.
- [ ] **Logging**: Implement a production-level logging mechanism (e.g., Winston/Morgan) for better observability.
- [ ] **Query Optimization**: Implement indexing on frequently queried fields like `receiver` and `status`.
- [ ] **Pagination/Throttling**: Add server-side pagination for message history to handle large datasets.

### Frontend
- [ ] **UI Component Library**: Further segregate UI elements into a standardized design system folder.
- [ ] **State Management**: Utilize `useReducer` or a lightweight store for complex cross-component states (like real-time message notifications).
- [ ] **Performance**: Apply `React.memo` and `useCallback` hooks in the messaging list to optimize render cycles in large conversations.

---

## 📄 License
This project is proprietary and for assessment purposes.
