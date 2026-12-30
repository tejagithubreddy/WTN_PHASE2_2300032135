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
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
    @NotNull @Positive public Long studentId;
    @NotNull @Min(0) @Max(100) public Integer score;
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
        item.id=id;
        return rows.save(item);
    }
    void delete(long id){get(id);rows.deleteById(id);}
}

@RestController
@RequestMapping("/marks")
class RecordController {
    final RecordService service;
    RecordController(RecordService service){this.service=service;}
    @GetMapping List<Entry> all(){return service.rows.findAll();}
    @GetMapping("/{id}") Entry get(@PathVariable long id){return service.get(id);}
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    Entry create(@Valid @RequestBody Entry input){
        Entry saved=service.save(null,input);

        return saved;
    }
    @PutMapping("/{id}") Entry update(@PathVariable long id,@Valid @RequestBody Entry input){
        return service.save(id,input);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    void delete(@PathVariable long id){service.delete(id);}


    private final Set<String> registrations=java.util.concurrent.ConcurrentHashMap.newKeySet();
    @org.springframework.kafka.annotation.KafkaListener(topics="student-events",groupId="marks-lab")
    void receive(String id){
        registrations.add(id);
        System.out.println("New student registered: "+id);
    }
    @GetMapping("/registrations") Set<String> registrations(){return registrations;}
}
