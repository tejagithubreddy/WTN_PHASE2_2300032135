package campus;

import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

@Service
class StudentService {
    final StudentRepository rows;
    StudentService(StudentRepository rows){ this.rows=rows; }
    List<Student> all(){ return rows.findAll(); }
    Student get(long id){ return rows.findById(id).orElseThrow(StudentNotFoundException::new); }
    Student save(Long id,Student data){
        if(id!=null) get(id);
        if(rows.existsByEmailAndStudentIdNot(data.email,id==null?-1L:id)) throw new DuplicateStudentException();
        if(data.marks==null || data.marks<0 || data.marks>100) throw new InvalidMarksException();
        data.studentId=id;
        return rows.save(data);
    }
    void remove(long id){ get(id); rows.deleteById(id); }
}

@ResponseStatus(HttpStatus.NOT_FOUND)
class StudentNotFoundException extends RuntimeException {}
@ResponseStatus(HttpStatus.CONFLICT)
class DuplicateStudentException extends RuntimeException {}
@ResponseStatus(HttpStatus.BAD_REQUEST)
class InvalidMarksException extends RuntimeException {}
