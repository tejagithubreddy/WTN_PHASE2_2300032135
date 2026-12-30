# Day 07 Monolithic Architecture

POST a department with a name and a course with a title. Create a student and request /marks/1. The modules share a process and database, so one deployment updates all four. Day 8 separates storage and deployment at the cost of network calls.

```mermaid
graph LR
  HTTP --> Application
  Application --> Students
  Application --> Departments
  Application --> Courses
  Application --> Marks
  Marks --> Students
  Students --> DB
  Departments --> DB
  Courses --> DB
```

## Run

Run `mvn test` and `mvn spring-boot:run`. Import campus.postman_collection.json into Postman. The base URL is http://localhost:8081. The collection assumes a fresh database and ID 1.

The default database is ephemeral H2. For MySQL create studentdb and set DB_URL to jdbc:mysql://localhost:3306/studentdb, DB_USER and DB_PASSWORD in the application environment before startup. Keep test runs on H2.
