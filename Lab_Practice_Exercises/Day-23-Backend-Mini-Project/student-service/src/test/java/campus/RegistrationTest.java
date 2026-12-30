package campus;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class RegistrationTest {
    @Mock RecordService service;
    @Mock KafkaTemplate<String,String> events;
    @InjectMocks RecordController controller;

    @Test void publishesTheGeneratedId(){
        Entry input=new Entry();
        Entry saved=new Entry();
        saved.studentId=42L;
        when(service.save(null,input)).thenReturn(saved);
        controller.events=events;
        assertSame(saved,controller.create(input));
        verify(events).send("student-events","42");
    }

    @Test void failedSaveDoesNotPublish(){
        Entry input=new Entry();
        when(service.save(null,input)).thenThrow(new IllegalStateException());
        controller.events=events;
        assertThrows(IllegalStateException.class,()->controller.create(input));
        verifyNoInteractions(events);
    }

    @Test void fallbackReportsUnavailable(){
        CourseLookup lookup=new CourseLookup(mock(Catalog.class));
        assertEquals(false,lookup.offline(new RuntimeException()).get("available"));
    }
}
