# CliniquePlus 🩺 — Système de Gestion Clinique Informatisé

CliniquePlus est une application web intégrée conçue pour harmoniser la gestion des patients, des rendez-vous des clients, et le flux de facturation entre trois acteurs majeurs de l'hôpital : les **Médecins**, les **Pharmaciens** et les **Caissiers**. 

Le projet est conçu pour être entièrement conteneurisé avec **Docker**, utilisant **Spring Boot** au backend, **Angular + Bootstrap** au frontend, et **SQLite** comme système de stockage persistant.

---

## 🚀 Comment l'utiliser en local avec Docker ?

Toutes vos configurations et services sont orchestrés par Docker. Suivez ces étapes simples pour déployer l'intégralité du projet sur votre machine de développement :

### 1. Prérequis
Assurez-vous que **Docker** et **Docker-Compose** sont installés et configurés :
* [Installer Docker](https://docs.docker.com/get-dir/)
* [Installer Docker Compose](https://docs.docker.com/compose/install/)

### 2. Lancement des Services
Ouvrez votre terminal dans le répertoire racine du projet (contenant le fichier `docker-compose.yml`) et exécutez la commande d'orchestration suivante :

```bash
docker-compose up --build -d
```

* **`--build`** : Force la compilation de l'image Spring Boot (Maven package) et de l'image Angular (Nginx build statique).
* **`-d`** : Lance les conteneurs en tâche de fond (mode détaché).

### 3. Accès aux Applications
* **Frontend Client (Angular + Bootstrap)** : `http://localhost:4200`
* **API Backend (Spring Boot Core REST)** : `http://localhost:8080/api`
* **Base de données SQLite** : Fichier binaire `clinic.db` localisé dans le volume persistant `sqlite-data` de Docker.

### 4. Arrêt du Service
Pour arrêter l'ensemble des conteneurs sans perdre vos dossiers patients (sécurisés par volume) :
```bash
docker-compose down
```

---

## 🗂️ Architecture et Organisation des Dossiers

L'arborescence physique de votre projet est structurée à la perfection comme suit :

* **`/springboot-backend/`** : Code source Java Spring Boot et configuration Maven.
  * `Dockerfile` : Compilation Maven multi-étape et image JDK 17 légère.
  * `pom.xml` : Gestion des dépendances (`spring-boot-starter-data-jpa`, JDBC SQLite).
  * `/src/main/resources/application.properties` : Propriétés du connecteur SQLite.
* **`/angular-frontend/`** : Code source Angular & styles Bootstrap.
  * `Dockerfile` : Compilation de production Node.js et serveur Web Nginx.
  * `package.json` : Dépendances Angular, RxJS et Bootstrap 5.
* **`docker-compose.yml`** : Fichier d'orchestration orchestrant le backend, le frontend, et l'initialisation du fichier de base de données persistant SQLite.

---

## 💡 Configuration Persistante SQLite

Dans Spring Boot, SQLite est instancié sans serveur lourd via les connecteurs Hibernate nativement intégrés dans `application.properties` :

```properties
spring.datasource.url=jdbc:sqlite:/data/clinic.db
spring.datasource.driver-class-name=org.sqlite.JDBC
spring.jpa.database-platform=org.hibernate.dialect.SQLiteDialect
spring.jpa.hibernate.ddl-auto=update
```

Grâce au mapping de volumes dans `docker-compose.yml` :
```yaml
volumes:
  - sqlite-data:/data
```
Le fichier de base de données `clinic.db` survit aux redémarrages ou suppressions des conteneurs.

---

## 🩺 Les Flux Métier Présents dans l'Application

1. **Section Landing Page 3D** : Une page vitrine immersive avec des diaporamas fluides d'arrière-plan provenant du web, expliquant explicitement le rôle d'une landing page de conversion.
2. **Espace Médecin** :
   * Gestion complète du fichier des patients.
   * Édition automatisée du parcours clinique et des antécédents médicaux.
   * Émission d'ordonnances pharmaceutiques détaillées chiffrées.
   * Planification des rendez-vous.
3. **Espace Pharmacien** :
   * Visualisation temps-réel de la file d'attente des prescriptions faites par les médecins.
   * Vérification des encaissements caisse avant délivrance.
   * Validation de remise des boîtes de médicaments prescrits.
   * Catalogue des tarifs de référence.
4. **Espace Caissière & Mini-Comptabilité** :
   * Encaissement des factures d'ordonnances par Espèces, Carte ou Assurance.
   * Rapport instantané du chiffre d'affaires clinique encaissé.
   * **Bouton d'Impression PDF** : Génère un dossier médical d'hôpital complet au format A4 réglementaire prêt à être imprimé ou sauvegardé sur ordinateur !
5. **Système d'Alerte No-Show** :
   * Une bannière d'alerte visuelle s'allume automatiquement en rouge dès qu'un patient est marqué absent lors de son rendez-vous.
   * Module interactif permettant d'envoyer immédiatement un SMS ou un appel d'urgence automatisé simulé au patient absent pour reprogrammer sa visite.

---

Développé pour un usage médical sécurisé, moderne et intuitif !
"# cliniqueplus" 
