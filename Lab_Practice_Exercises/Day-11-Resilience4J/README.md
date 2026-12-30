# Day 11 Resilience4J

Stop course-service. Call /students/catalog on port 8081 several times. The fallback returns available=false. Inspect /actuator/circuitbreakers. After at least two calls, a 50% failure rate opens the circuit. Restart the service, allow registration and wait 10 seconds before probing again.

## Run

Run `mvn package` here. In separate terminals run `mvn spring-boot:run` inside each service directory.

Start registry first at http://localhost:8761. Start student-service (8081), course-service (8082) and marks-service (8083). Start gateway last on 8080. Stop the agriculture demo first if it uses this port. Wait for discovery before sending requests.

Import services.postman_collection.json. Run individual requests to keep records around for follow-up checks. Each service uses H2 by default. To persist records create studentdb, coursedb and marksdb in MySQL. Set DB_USER, DB_PASSWORD and a different DB_URL per process, for example jdbc:mysql://localhost:3306/coursedb for course-service. Swagger UI is available on each data service under /swagger-ui/index.html.
