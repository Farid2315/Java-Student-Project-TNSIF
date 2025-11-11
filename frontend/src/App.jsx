import React, { useState, useEffect } from "react";
import axios from "axios";
import StudentTable from "./components/StudentTable";
import AddStudentModal from "./components/AddStudentModal";
import { Button, Container, Row, Col } from "react-bootstrap";

export default function App() {
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:8080/students/all");
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  // Add new student
  const addStudent = async (studentData) => {
    try {
      await axios.post("http://localhost:8080/students/add", studentData);
      fetchStudents();
      setShowModal(false);
    } catch (err) {
      console.error("Error adding student:", err);
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await axios.delete(`http://localhost:8080/students/delete/${id}`);
      fetchStudents();
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <Container fluid className="p-5 bg-light min-vh-100">
      <Row className="mb-4">
        <Col className="text-center">
          <h1 className="fw-bold text-primary mb-3">
            🎓 Student Management Dashboard
          </h1>
          <p className="text-secondary">
            Manage students, colleges, and certificates with ease.
          </p>
          <Button variant="primary" onClick={() => setShowModal(true)}>
            ➕ Add New Student
          </Button>
        </Col>
      </Row>

      <Row>
        <Col>
          <StudentTable students={students} onDelete={deleteStudent} />
        </Col>
      </Row>

      <AddStudentModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        onAdd={addStudent}
      />
    </Container>
  );
}
