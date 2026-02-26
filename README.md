# DIT127 Web applications 2026: Group 4

## Information
More information about our project and system design can be found in the `REPORT.md` file.

## Running the application
### Step 1 – Install Docker and Docker Compose
Make sure Docker **and Docker Compose** are installed on your machine.

- On **Windows / macOS**, Docker Compose is included with Docker Desktop.
- On **Linux**, Docker Compose may need to be installed separately unless using Docker Desktop.

You can download Docker Desktop here: [https://www.docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop)

To verify installation, run:
```bash
docker --version
docker compose version
```

---

### Step 2 - Clone the repository
Clone the repository into a folder of your choice:
```bash
git clone https://git.chalmers.se/courses/dat076/2026/project-group-4.git
```

---

### Step 3 - Build and start the Docker container
Navigate to the project directory:
```bash
cd /path/to/project-group-4
```
Then run Docker Compose:
```bash
docker compose up --build
```
The first build may take a few minutes as Docker install all dependencies.

---

### Step 4 - Access the Web Application
Once the containers are up and running, open your browser and go to:
```arduino
http://localhost:5173/
```
