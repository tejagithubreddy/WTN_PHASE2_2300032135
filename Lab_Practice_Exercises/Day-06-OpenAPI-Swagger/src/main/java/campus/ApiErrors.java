package campus;

import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

@RestControllerAdvice
class ApiErrors {
    @ExceptionHandler(StudentNotFoundException.class) @ResponseStatus(HttpStatus.NOT_FOUND)
    String missing(){return "No student with this ID";}
    @ExceptionHandler({DuplicateStudentException.class,org.springframework.dao.DataIntegrityViolationException.class})
    @ResponseStatus(HttpStatus.CONFLICT)
    String duplicate(){return "Email already registered";}
    @ExceptionHandler({InvalidMarksException.class,org.springframework.web.bind.MethodArgumentNotValidException.class})
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    String invalid(){return "Check name, department, email and marks (0 to 100)";}
}
