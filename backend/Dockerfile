FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -B -DskipTests clean package

FROM eclipse-temurin:21-jre-noble
WORKDIR /app
RUN mkdir -p /app/data \
    && groupadd --system app \
    && useradd --system --gid app --home-dir /app --no-create-home app \
    && chown -R app:app /app
COPY --from=build --chown=app:app /app/target/autoecole-api-1.0.0.jar app.jar
USER app
EXPOSE 8082
ENV SERVER_PORT=8082
ENTRYPOINT ["java", "-jar", "app.jar"]
