package campus;

import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

@RestController
@RequestMapping("/students")
class StudentController {
    final StudentService service;
    StudentController(StudentService service){ this.service=service; }

    @GetMapping
    List<Student> list(){ return service.all(); }

    @GetMapping("/{id}")
    Student one(@PathVariable long id){ return service.get(id); }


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
        if(department!=null) return service.rows.findByDepartment(department);
        if(name!=null) return service.rows.findByStudentName(name);
        return service.rows.findByMarksGreaterThan(above);
    }

}
