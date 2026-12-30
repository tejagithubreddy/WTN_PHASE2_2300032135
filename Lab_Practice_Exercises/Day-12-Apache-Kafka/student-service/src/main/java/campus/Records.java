package campus;

import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import jakarta.persistence.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.web.server.ResponseStatusException;

@Entity
class Entry {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long studentId;
    @NotBlank public String studentName;
    @NotBlank public String department;
    @NotBlank @Email public String email;
    @NotNull @Min(0) @Max(100) public Integer marks;
}

interface Records extends JpaRepository<Entry,Long>{}

@Service
class RecordService {
    final Records rows;
    RecordService(Records rows){this.rows=rows;}
    Entry get(long id){
        return rows.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));
    }
    Entry save(Long id,Entry item){
        if(id!=null) get(id);
        item.studentId=id;
        return rows.save(item);
    }
    void delete(long id){get(id);rows.deleteById(id);}
}

@RestController
@RequestMapping("/students")
class RecordController {
    final RecordService service;
    RecordController(RecordService service){this.service=service;}
    @GetMapping List<Entry> all(){return service.rows.findAll();}
    @GetMapping("/{id}") Entry get(@PathVariable long id){return service.get(id);}
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    Entry create(@Valid @RequestBody Entry input){
        Entry saved=service.save(null,input);
        events.send("student-events",saved.studentId.toString());
        return saved;
    }
    @PutMapping("/{id}") Entry update(@PathVariable long id,@Valid @RequestBody Entry input){
        return service.save(id,input);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    void delete(@PathVariable long id){service.delete(id);}
    @org.springframework.beans.factory.annotation.Autowired org.springframework.kafka.core.KafkaTemplate<String,String> events;

}

@org.springframework.cloud.openfeign.FeignClient(name="course-service")
interface Catalog {
    @GetMapping("/courses") List<Map<String,Object>> list();
}

@RestController
class CourseLookup {
    final Catalog catalog;
    CourseLookup(Catalog catalog){this.catalog=catalog;}
    @GetMapping("/students/catalog")
    @io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker(name="catalog",fallbackMethod="offline")
    public Map<String,Object> catalog(){return Map.of("available",true,"courses",catalog.list());}
    public Map<String,Object> offline(Throwable cause){return Map.of("available",false,"courses",List.of());}
}
