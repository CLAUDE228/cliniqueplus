# Étape 1 : Build de l'application avec Maven
FROM maven:3.8.4-openjdk-17-slim AS build
WORKDIR /app

# Copie du pom.xml et téléchargement des dépendances
COPY pom.xml .
RUN mvn dependency:go-offline

# Copie des sources et build du JAR
COPY src ./src
RUN mvn clean package -DskipTests

# Étape 2 : Exécution de l'application
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Copie du JAR depuis l'étape de build
COPY --from=build /app/target/clinic-0.0.1-SNAPSHOT.jar app.jar

# Création du dossier pour la base de données SQLite
RUN mkdir /data
VOLUME /data

# Exposer le port de l'application
EXPOSE 8080

# Commande d'exécution
ENTRYPOINT ["java", "-jar", "app.jar"]
