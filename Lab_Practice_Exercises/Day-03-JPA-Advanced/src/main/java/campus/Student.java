package campus;

import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import jakarta.persistence.*;

@Entity
public class Student {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long studentId;
    @NotBlank public String studentName;
    @NotBlank public String department;
    @Column(unique=true) @NotBlank @Email public String email;
    @NotNull @Min(0) @Max(100) public Integer marks;
    @OneToOne(cascade=CascadeType.ALL) public Address address;
    @ManyToOne public Department unit;
    @ManyToMany(fetch=FetchType.EAGER) public Set<Course> courses = new HashSet<>();
}

@Entity class Address {
    @Id @GeneratedValue public Long id;
    public String city;
}
@Entity class Department {
    @Id @GeneratedValue public Long id;
    public String name;
    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy="unit") public List<Student> students;
}
@Entity class Course {
    @Id @GeneratedValue public Long id;
    public String title;
}
