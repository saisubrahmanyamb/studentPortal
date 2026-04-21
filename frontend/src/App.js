import React from "react";
import StudentForm from "./components/StudentForm";
import "./App.css";

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <h1 className="title">Student Registration Form</h1>
        <p className="subtitle">Enter student details and save them to MongoDB.</p>
      </header>

      <main className="content">
        <StudentForm />
      </main>

      <footer className="footer">
        <span>React → Express → MongoDB</span>
      </footer>
    </div>
  );
}

