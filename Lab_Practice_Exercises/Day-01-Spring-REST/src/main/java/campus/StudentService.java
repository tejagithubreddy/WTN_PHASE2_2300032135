package campus;

import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

@Service
class StudentService {
    private final Map<Long,Student> rows = new LinkedHashMap<>();
    private long sequence;
    synchronized List<Student> all(){ return List.copyOf(rows.values()); }
    synchronized Student get(long id){
        if(!rows.containsKey(id)) throw new StudentNotFoundException();
        return rows.get(id);
    }
    synchronized Student save(Long id, Student data){
        if(id!=null) get(id);
        data.studentId=id==null?++sequence:id;
        rows.put(data.studentId,data);
        return data;
    }
    synchronized void remove(long id){ get(id); rows.remove(id); }
}

@ResponseStatus(HttpStatus.NOT_FOUND)
class StudentNotFoundException extends RuntimeException {}
@ResponseStatus(HttpStatus.CONFLICT)
class DuplicateStudentException extends RuntimeException {}
@ResponseStatus(HttpStatus.BAD_REQUEST)
class InvalidMarksException extends RuntimeException {}
