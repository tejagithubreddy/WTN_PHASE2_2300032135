# Day 06 OpenAPI Swagger

Visit http://localhost:8081/swagger-ui/index.html and expand POST /students. Use Try it out, copy the new ID and call GET /students/{id}. Inspect the generated schemas at /v3/api-docs.

## Run

Run `mvn test` and `mvn spring-boot:run`. Import campus.postman_collection.json into Postman. The base URL is http://localhost:8081. The collection assumes a fresh database and ID 1.

The default database is ephemeral H2. For MySQL create studentdb and set DB_URL to jdbc:mysql://localhost:3306/studentdb, DB_USER and DB_PASSWORD in the application environment before startup. Keep test runs on H2.
