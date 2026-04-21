import React, { useState } from "react";
import axios from "axios";

const initialForm = { name: "", email: "", course: "", age: "" };

export default function StudentForm() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    if (!form.name.trim() || !form.email.trim() || !form.course.trim() || !String(form.age).trim()) {
      return "All fields are required.";
    }

    const numericAge = Number(form.age);
    if (Number.isNaN(numericAge)) return "Age must be a number.";

    return null;
  }

  async function onSubmit(e) {
    e.preventDefault();

    // Frontend validation before sending to the backend.
    const error = validate();
    if (error) {
      alert(error);
      return;
    }

    try {
      setSubmitting(true);

      // Because we set "proxy" in frontend/package.json,
      // "/api/students" automatically goes to http://localhost:5000/api/students in development.
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        course: form.course.trim(),
        age: Number(form.age)
      };

      console.log("Submitting student:", payload);
      const res = await axios.post("/api/students", payload);
      console.log("Saved student:", res.data);

      alert("Student registered successfully!");
      setForm(initialForm);
    } catch (err) {
      console.error("Submit error:", err);
      const message =
        err?.response?.data?.message || "Failed to submit. Check backend server and MongoDB.";
      alert(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="card" onSubmit={onSubmit}>
      <div className="field">
        <label className="label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          className="input"
          value={form.name}
          onChange={onChange}
          placeholder="Enter name"
        />
      </div>

      <div className="field">
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="input"
          value={form.email}
          onChange={onChange}
          placeholder="Enter email"
        />
      </div>

      <div className="field">
        <label className="label" htmlFor="course">
          Course
        </label>
        <input
          id="course"
          name="course"
          className="input"
          value={form.course}
          onChange={onChange}
          placeholder="Enter course"
        />
      </div>

      <div className="field">
        <label className="label" htmlFor="age">
          Age
        </label>
        <input
          id="age"
          name="age"
          className="input"
          value={form.age}
          onChange={onChange}
          placeholder="Enter age"
          inputMode="numeric"
        />
      </div>

      <button className="button" type="submit" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}

