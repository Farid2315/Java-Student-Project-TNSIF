import React, { useState } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";

export default function AddStudentModal({ show, handleClose, onAdd }) {
  const [student, setStudent] = useState({
    name: "",
    roll: "",
    qualification: "",
    course: "",
    year: "",
    hallTicketNo: "",
    college: { collegeName: "", location: "" },
    certificate: { certificateName: "", issuedBy: "", issueDate: "" },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("college.")) {
      setStudent({
        ...student,
        college: { ...student.college, [name.split(".")[1]]: value },
      });
    } else if (name.startsWith("certificate.")) {
      setStudent({
        ...student,
        certificate: { ...student.certificate, [name.split(".")[1]]: value },
      });
    } else {
      setStudent({ ...student, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(student);
  };

  return (
    <Modal show={show} onHide={handleClose} centered backdrop="static">
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>Add New Student</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  name="name"
                  value={student.name}
                  onChange={handleChange}
                  required
                  placeholder="Full Name"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Roll No</Form.Label>
                <Form.Control
                  type="number"
                  name="roll"
                  value={student.roll}
                  onChange={handleChange}
                  placeholder="Roll Number"
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Qualification</Form.Label>
                <Form.Control
                  name="qualification"
                  value={student.qualification}
                  onChange={handleChange}
                  placeholder="Qualification"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Course</Form.Label>
                <Form.Control
                  name="course"
                  value={student.course}
                  onChange={handleChange}
                  placeholder="Course"
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Year</Form.Label>
                <Form.Control
                  type="number"
                  name="year"
                  value={student.year}
                  onChange={handleChange}
                  placeholder="Year"
                />
              </Form.Group>
            </Col>
            <Col md={8}>
              <Form.Group className="mb-3">
                <Form.Label>Hall Ticket No</Form.Label>
                <Form.Control
                  type="number"
                  name="hallTicketNo"
                  value={student.hallTicketNo}
                  onChange={handleChange}
                  placeholder="Hall Ticket Number"
                />
              </Form.Group>
            </Col>
          </Row>

          <hr />
          <h6 className="text-primary">🏫 College Info</h6>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>College Name</Form.Label>
                <Form.Control
                  name="college.collegeName"
                  value={student.college.collegeName}
                  onChange={handleChange}
                  placeholder="College Name"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Location</Form.Label>
                <Form.Control
                  name="college.location"
                  value={student.college.location}
                  onChange={handleChange}
                  placeholder="Location"
                />
              </Form.Group>
            </Col>
          </Row>

          <h6 className="text-primary">📜 Certificate Info</h6>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Certificate Name</Form.Label>
                <Form.Control
                  name="certificate.certificateName"
                  value={student.certificate.certificateName}
                  onChange={handleChange}
                  placeholder="Certificate Name"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Issued By</Form.Label>
                <Form.Control
                  name="certificate.issuedBy"
                  value={student.certificate.issuedBy}
                  onChange={handleChange}
                  placeholder="Issued By"
                />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Issue Date</Form.Label>
                <Form.Control
                  type="date"
                  name="certificate.issueDate"
                  value={student.certificate.issueDate}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <div className="text-end">
            <Button variant="secondary" onClick={handleClose} className="me-2">
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Add Student
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
