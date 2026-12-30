package campus;

import java.util.List;
import org.springframework.data.jpa.repository.*;

public interface StudentRepository extends JpaRepository<Student,Long> {
    List<Student> findByStudentName(String name);
    List<Student> findByDepartment(String department);
    List<Student> findByMarksGreaterThan(int minimum);
    boolean existsByEmailAndStudentIdNot(String email,Long id);

}
