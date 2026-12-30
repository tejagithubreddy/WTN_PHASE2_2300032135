# Day 05 Spring Testing

Read src/test/java/campus/ApiTest.java. Mockito isolates the repository in ServiceTest. MockMvc sends requests through validation, controllers and persistence in ApiTest. Run mvn test with the default in-memory database.

## Run

Run `mvn test` and `mvn spring-boot:run`. Import campus.postman_collection.json into Postman. The base URL is http://localhost:8081. The collection assumes a fresh database and ID 1.

The default database is ephemeral H2. For MySQL create studentdb and set DB_URL to jdbc:mysql://localhost:3306/studentdb, DB_USER and DB_PASSWORD in the application environment before startup. Keep test runs on H2.
