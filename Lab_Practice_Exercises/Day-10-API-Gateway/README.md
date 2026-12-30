# Day 10 API Gateway

Compare GET http://localhost:8082/courses with GET http://localhost:8080/api/courses. The gateway strips the first path segment and resolves the service through Eureka. Repeat with students and marks.

## Run

Run `mvn package` here. In separate terminals run `mvn spring-boot:run` inside each service directory.

Start registry first at http://localhost:8761. Start student-service (8081), course-service (8082) and marks-service (8083). Start gateway last on 8080. Stop the agriculture demo first if it uses this port. Wait for discovery before sending requests.

Import services.postman_collection.json. Run individual requests to keep records around for follow-up checks. Each service uses H2 by default. To persist records create studentdb, coursedb and marksdb in MySQL. Set DB_USER, DB_PASSWORD and a different DB_URL per process, for example jdbc:mysql://localhost:3306/coursedb for course-service. Swagger UI is available on each data service under /swagger-ui/index.html.
