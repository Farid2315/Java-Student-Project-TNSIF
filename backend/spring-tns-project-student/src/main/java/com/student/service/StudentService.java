package com.student.service;

import java.util.List;

import com.student.entity.StudentEntity;

public interface StudentService {
    StudentEntity saveStudent(StudentEntity student);
    List<StudentEntity> getAllStudents();
    StudentEntity getStudentById(Long id);
    StudentEntity updateStudent(Long id, StudentEntity student);
    void deleteStudent(Long id);
}

