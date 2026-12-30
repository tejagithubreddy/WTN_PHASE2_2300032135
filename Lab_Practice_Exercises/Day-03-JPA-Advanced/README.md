# Day 03 JPA Advanced

Try /students/page?page=0&size=2&sort=marks and /students/search?department=CSE. The first sorts ascending. The JPQL ranking sorts descending. Student.java maps an address, department and courses using three different cardinalities.

## Run

Run `mvn test` and `mvn spring-boot:run`. Import campus.postman_collection.json into Postman. The base URL is http://localhost:8081. The collection assumes a fresh database and ID 1.

The default database is ephemeral H2. For MySQL create studentdb and set DB_URL to jdbc:mysql://localhost:3306/studentdb, DB_USER and DB_PASSWORD in the application environment before startup. Keep test runs on H2.
