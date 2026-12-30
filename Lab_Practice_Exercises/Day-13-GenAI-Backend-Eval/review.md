# Integration review

```mermaid
graph LR
  Client --> Gateway
  Gateway --> Students
  Gateway --> Courses
  Gateway --> Marks
  Gateway --> Eureka
  Students -->|Feign| Courses
  Students -->|student-events| Kafka
  Kafka --> Marks
```

| Trial | Expected response |
|---|---|
| POST /api/students with valid fields | 201 with a generated ID |
| POST a score of 101 | 400 |
| GET /api/students/999999 on a clean database | 404 |
| DELETE an existing ID | 204 |
| Stop course-service and call /api/students/catalog | Fallback with available false |

A Feign connection exception can occur while Eureka still lists a stopped instance. Compare the direct course endpoint and the registry before changing the circuit threshold.

The sample publishes after saving. A broker failure may leave a saved student without a notification. A durable outbox and consumer deduplication would address this. Add a unique email constraint before sharing a production registration endpoint.
