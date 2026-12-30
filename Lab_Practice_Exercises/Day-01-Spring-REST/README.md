# Day 01 Spring REST

Register a student with POST /students. Copy the returned studentId into GET, PUT and DELETE /students/{id}. A second GET after deletion should return 404. The map is cleared on restart.

## Run

Run `mvn test` and `mvn spring-boot:run`. Import campus.postman_collection.json into Postman. The base URL is http://localhost:8081. The collection assumes a fresh database and ID 1.
