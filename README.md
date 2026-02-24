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
cd "Mohd Tech Agency"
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
npm run seed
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

### 6. Running Tests
The backend includes a suite of automated tests.
```bash
cd backend
npm test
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
*(Add your screenshots here)*
- **Dashboard**: `[Link to screenshot]`
- **Project Management**: `[Link to screenshot]`
- **Messaging System**: `[Link to screenshot]`

---

## 📈 (Future Scope)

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
