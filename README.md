## Student Registration Form (Full Stack)

Beginner-friendly full-stack project:

- **Frontend**: React (functional components + hooks)
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)

### Folder structure

- `backend/` Express API + Mongoose model
- `frontend/` React app (form UI)

### API endpoints

- `POST /api/students` → add new student
- `GET /api/students` → get all students

### How the data flows

1. **React** collects the form data (controlled inputs).
2. On submit, React uses **axios** to send a `POST` request to **Express**.
3. Express validates the data and uses **Mongoose** to save it into **MongoDB**.
4. Express returns the saved student as JSON, and React shows a success alert.

### Running instructions

1) Start MongoDB

- Make sure MongoDB is running locally on:
  `mongodb://127.0.0.1:27017/studentDB`

2) Install dependencies

Backend:

```bash
cd backend
npm install
```

Frontend:

```bash
cd ../frontend
npm install
```

3) Run the backend (port 5000)

```bash
cd backend
npm start
```

4) Run the frontend (port 3000)

Open a new terminal:

```bash
cd frontend
npm start
```

Now open the browser at `http://localhost:3000`.

