package campus;

import java.util.List;
import org.springframework.data.jpa.repository.*;

public interface StudentRepository extends JpaRepository<Student,Long> {
    List<Student> findByStudentName(String name);
    List<Student> findByDepartment(String department);
    List<Student> findByMarksGreaterThan(int minimum);
    boolean existsByEmailAndStudentIdNot(String email,Long id);
    @Query("select s from Student s where s.department = ?1 order by s.marks desc")
    List<Student> ranking(String department);
}
