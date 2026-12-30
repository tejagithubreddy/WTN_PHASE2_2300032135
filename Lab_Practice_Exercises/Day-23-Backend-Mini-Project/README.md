# Day 23 Backend Mini Project

Combine the service labs into a student management demo. Register a student, add a course and submit marks using the returned ID. Confirm the event in /api/marks/registrations and test the course fallback by stopping course-service.

## Run

Run `mvn package` here. In separate terminals run `mvn spring-boot:run` inside each service directory.

1. Start Kafka first with `docker compose up -d`. After the broker starts run `docker compose exec kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --create --if-not-exists --topic student-events --partitions 1 --replication-factor 1`.

Start registry first at http://localhost:8761. Start student-service (8081), course-service (8082) and marks-service (8083). Start gateway last on 8080. Stop the agriculture demo first if it uses this port. Wait for discovery before sending requests.

Import services.postman_collection.json. Run individual requests to keep records around for follow-up checks. Each service uses H2 by default. To persist records create studentdb, coursedb and marksdb in MySQL. Set DB_USER, DB_PASSWORD and a different DB_URL per process, for example jdbc:mysql://localhost:3306/coursedb for course-service. Swagger UI is available on each data service under /swagger-ui/index.html.
