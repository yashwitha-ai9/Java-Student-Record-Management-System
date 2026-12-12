FROM eclipse-temurin:21-jdk AS build

WORKDIR /app

COPY backend/student-management/mvnw .
COPY backend/student-management/.mvn .mvn
COPY backend/student-management/pom.xml .

RUN chmod +x mvnw
RUN ./mvnw dependency:go-offline

COPY backend/student-management/src src

RUN ./mvnw clean package -DskipTests

FROM eclipse-temurin:21-jre

WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080

CMD ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar app.jar"]
