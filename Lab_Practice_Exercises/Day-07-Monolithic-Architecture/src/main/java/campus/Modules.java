package campus;

import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import org.springframework.data.jpa.repository.JpaRepository;

interface Courses extends JpaRepository<Course,Long>{}
interface Departments extends JpaRepository<Department,Long>{}

@RestController
class Modules {
    final Courses courses;
    final Departments departments;
    final StudentService students;
    Modules(Courses c,Departments d,StudentService s){courses=c;departments=d;students=s;}
    @GetMapping("/courses") List<Course> courses(){return courses.findAll();}
    @PostMapping("/courses") Course add(@RequestBody Course c){return courses.save(c);}
    @GetMapping("/departments") List<Department> departments(){return departments.findAll();}
    @PostMapping("/departments") Department add(@RequestBody Department d){return departments.save(d);}
    @GetMapping("/marks/{id}") int marks(@PathVariable long id){return students.get(id).marks;}
}
