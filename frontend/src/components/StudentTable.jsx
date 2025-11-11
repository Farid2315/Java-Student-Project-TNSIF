import React from "react";
import { Table, Button } from "react-bootstrap";

export default function StudentTable({ students, onDelete }) {
  return (
    <div className="bg-white shadow-lg rounded p-4">
      <h4 className="mb-3 text-primary fw-semibold">📚 Student List</h4>

      {students.length === 0 ? (
        <p className="text-center text-muted">No students found.</p>
      ) : (
        <Table hover responsive bordered>
          <thead className="table-primary">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Roll</th>
              <th>Course</th>
              <th>College</th>
              <th>Certificate</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.roll}</td>
                <td>{s.course}</td>
                <td>{s.college?.collegeName}</td>
                <td>{s.certificate?.certificateName}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(s.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}
