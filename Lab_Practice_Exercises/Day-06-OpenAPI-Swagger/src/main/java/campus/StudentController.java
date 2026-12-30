package campus;

import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.data.domain.*;
import io.swagger.v3.oas.annotations.Operation;

@RestController
@RequestMapping("/students")
class StudentController {
    final StudentService service;
    StudentController(StudentService service){ this.service=service; }

    @GetMapping
    List<Student> list(){ return service.all(); }

    @GetMapping("/{id}")
    Student one(@PathVariable long id){ return service.get(id); }

    @Operation(summary="Register a student with a unique email and marks between 0 and 100")
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    Student add(@Valid @RequestBody Student student){ return service.save(null,student); }

    @PutMapping("/{id}")
    Student edit(@PathVariable long id,@Valid @RequestBody Student student){ return service.save(id,student); }

    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    void remove(@PathVariable long id){ service.remove(id); }

    @GetMapping("/search")
    List<Student> search(@RequestParam(required=false) String department,
                         @RequestParam(required=false) String name,
                         @RequestParam(defaultValue="-1") int above){
        if(department!=null) return service.rows.ranking(department);
        if(name!=null) return service.rows.findByStudentName(name);
        return service.rows.findByMarksGreaterThan(above);
    }

    @GetMapping("/page")
    List<Student> page(@RequestParam(defaultValue="0") @Min(0) int page,
                       @RequestParam(defaultValue="10") @Min(1) @Max(100) int size,
                       @RequestParam(defaultValue="studentName") @Pattern(regexp="studentName|marks") String sort){
        return service.rows.findAll(PageRequest.of(page,size,Sort.by(sort,"studentId"))).getContent();
    }
}
