# Day 04 Exception Handling

Send a blank name, invalid email or marks of 101 and check for HTTP 400. Repeat a valid email to trigger 409. Look up a missing ID for 404. Review the handlers in ApiErrors.java.

## Run

Run `mvn test` and `mvn spring-boot:run`. Import campus.postman_collection.json into Postman. The base URL is http://localhost:8081. The collection assumes a fresh database and ID 1.

The default database is ephemeral H2. For MySQL create studentdb and set DB_URL to jdbc:mysql://localhost:3306/studentdb, DB_USER and DB_PASSWORD in the application environment before startup. Keep test runs on H2.
