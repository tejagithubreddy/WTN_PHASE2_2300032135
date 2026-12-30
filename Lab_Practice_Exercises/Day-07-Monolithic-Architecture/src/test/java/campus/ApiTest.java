package campus;

import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.junit.jupiter.api.Assertions.*;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.mockito.Mockito.*;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
class ServiceTest {
    @Mock StudentRepository rows;
    @InjectMocks StudentService service;
    @Test void create(){
        Student s=new Student();
        s.marks=80;
        when(rows.save(s)).thenReturn(s);
        assertSame(s,service.save(null,s));
        verify(rows).save(s);
    }
    @Test void retrieveAndDelete(){
        Student s=new Student();
        when(rows.findById(1L)).thenReturn(Optional.of(s));
        assertSame(s,service.get(1));
        service.remove(1);
        verify(rows).deleteById(1L);
    }
    @Test void absent(){
        assertThrows(StudentNotFoundException.class,()->service.get(88));
    }
}

@SpringBootTest @AutoConfigureMockMvc
class ApiTest {
    @Autowired MockMvc mvc;
    @Test void roundTrip() throws Exception {
        String body="""
            {"studentName":"Mira","department":"ECE","email":"mira@example.org","marks":90}
            """;
        mvc.perform(post("/students").contentType("application/json").content(body)).andExpect(status().isCreated());
        mvc.perform(post("/students").contentType("application/json").content(body)).andExpect(status().isConflict());
        mvc.perform(get("/students/1")).andExpect(jsonPath("$.marks").value(90));
        mvc.perform(put("/students/1").contentType("application/json").content(body.replace("90","91"))).andExpect(jsonPath("$.marks").value(91));
        mvc.perform(delete("/students/1")).andExpect(status().isNoContent());
        mvc.perform(get("/students/1")).andExpect(status().isNotFound());
    }
}
