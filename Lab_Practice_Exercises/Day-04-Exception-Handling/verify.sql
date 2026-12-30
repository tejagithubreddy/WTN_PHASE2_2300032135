CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;
-- Start the application and register a student before running the queries below.
SELECT * FROM student ORDER BY student_name;
SELECT department, AVG(marks) AS average_marks FROM student GROUP BY department;
