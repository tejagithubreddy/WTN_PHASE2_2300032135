CREATE DATABASE IF NOT EXISTS studentdb;
CREATE DATABASE IF NOT EXISTS coursedb;
CREATE DATABASE IF NOT EXISTS marksdb;
-- Run after the applications create their tables and you insert sample data.
SELECT student_id,student_name FROM studentdb.entry ORDER BY student_id;
SELECT title FROM coursedb.entry;
SELECT s.student_name,m.score FROM studentdb.entry s
JOIN marksdb.entry m ON s.student_id=m.student_id;
