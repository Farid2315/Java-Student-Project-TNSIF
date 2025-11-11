package com.student.service;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.student.entity.StudentEntity;
import com.student.repository.StudentRepository;

@Service
public class StudentServiceImpl implements StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public StudentEntity saveStudent(StudentEntity student) {
        return studentRepository.save(student);
    }

    @Override
    public List<StudentEntity> getAllStudents() {
        return studentRepository.findAll();
    }

    @Override
    public StudentEntity getStudentById(Long id) {
        return studentRepository.findById(id).orElse(null);
    }

    @Override
    public StudentEntity updateStudent(Long id, StudentEntity student) {
        Optional<StudentEntity> optional = studentRepository.findById(id);
        if (optional.isPresent()) {
            StudentEntity existing = optional.get();
            existing.setName(student.getName());
            existing.setCollege(student.getCollege());
            existing.setRoll(student.getRoll());
            existing.setQualification(student.getQualification());
            existing.setCourse(student.getCourse());
            existing.setYear(student.getYear());
            existing.setCertificate(student.getCertificate());
            existing.setHallTicketNo(student.getHallTicketNo());
            return studentRepository.save(existing);
        }
        return null;
    }

    @Override
    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }
}
