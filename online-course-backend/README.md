# Online Course Backend (Spring Boot)

Minimal Spring Boot backend for the online course frontend.

Run:
- Requires Java 17 and Maven.
- Build: `mvn clean package`
- Run: `mvn spring-boot:run` or `java -jar target/online-course-backend-0.0.1-SNAPSHOT.jar`

APIs:
- GET /api/courses
- POST /api/courses
- GET /api/courses/{id}
- PUT /api/courses/{id}
- DELETE /api/courses/{id}

- GET /api/users
- POST /api/users
- GET /api/users/{id}
- DELETE /api/users/{id}

H2 console: http://localhost:8080/h2-console (jdbc url: jdbc:h2:mem:onlinecourse)
