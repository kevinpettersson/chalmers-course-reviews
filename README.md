## Directory Structure
```bash
project-group-4/
│
├── client/                 # Frontend client (Vue.js)
│   ├── src/                # Vue components, views, services
│   ├── public/             # Static assets
│   └── package.json
│
├── server/                 # Backend server (Express + TypeScript)
│   ├── src/                # routes, models, business logic
│   └── package.json
│
├── docs/                   # Project documentation
|   |__ README.md           # Final report as .md
│   ├── report.pdf          # Final report as .pdf
│   └── img/                # Images used in report
│
├── Dockerfile              # Multi-stage Dockerfile for building the app
└── README.md               # This file
```
## Contributors

- Simon Johansson ([@jsimonsimme](https://github.com/simonsimme))  
- Kevin Petterson ([@kevinpettersson](https://github.com/kevinpettersson))  
- Felix Tan ([@SuperTan1](https://github.com/SuperTan1))  
- Yousef Noufal ([@yusnof](https://github.com/yusnof))

## Table of Contents 

1. [Introduction](#introduction)
2. [References](#references)
3. [User manual](#user-manual)
4. [Responsibilities](#responsibilities)
5. [Overview](#overview)
6. [Design](#design)
7. [Sequence Diagrams](#sequence-diagrams)
8. [Testing](#testing)

## Introduction
Students are constantly searching for courses to take, and many of us look up information about courses before enrolling in them. However, it can sometimes be difficult to find feedback from students who have previously taken a course. Another related issue is that students often want to know how many students have passed a course in the past. Although this information already exists, we have integrated it into our solution to make it easier to access and use.

Our idea is essentially a forum where students can post reviews about courses offered on campus. These reviews would be connected to specific courses, allowing other students to read about previous experiences before deciding whether to take the course.

## References

- [Bootstrap CSS](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Axios](https://v2.vuejs.org/v2/cookbook/using-axios-to-consume-apis.html?redirect=true) 
- [Vue](https://vuejs.org/guide/introduction.html)
- [Sequelize](https://sequelize.org/docs/v6/getting-started/)
- [Vitest](https://vitest.dev/guide/)
- [Express](https://expressjs.com/en/guide/routing.html)
- [TypeScript](https://www.typescriptlang.org/docs/)


## User manual

These are the steps needed to run the application locally.
### Database 
The database needs to be running as a docker container locally. Add the url so the application can communicate with the database in the ``.env`` file at ``path/to/project-group-4/server/.env``. For example:
```bash
DB_URL=your_database_url_here
```

### Running the frontend client
```bash
cd path/to/project-group-4/client
npm install 
npm run dev 
```

### Running the backend server
Also add a secret to your ``.env`` folder you created earlier:
`JWT_SECRET=your_jwt_secret_here`

```bash
cd path/to/project-group-4/server
npm install 
npm run dev 
```

### UI screenshots
#### Home
![UIscreenshot](./docs/img/UIscreenshot.png)
#### Login
![UIscreenshot](./docs/img/UIHome.png)
#### Course
![UIscreenshot](./docs/img/UIcourse.png)

## Running the deployed application
Alternatively, the application can be accessed through the deployed version at: http://dat076.cse.chalmers.se:5004/
 
### Responsibilities 
All team members have contributed to different parts of the codebase. While some individuals focused more on specific areas, the work has generally been shared and team members have contributed across multiple parts of the project.
* **Simon Johansson** - Frontend review component, External API, Fill db, backend course(model, router, service), Frontend service (review and course), user part of db, Depoy enviroments and other changes, test for respective parts, overall structure, USER DB integration.

* **Kevin Petterson** - Responsible for building frontend components such as CourseList and CourseCard. Building api endpoints in the backend and logic for data retrieval from the database as well as writing tests. 

* **Felix Tan** - Responsible for backend API calls, delete review feature, Description compnenet in frontned, wrote frontend and backend tests, and designing the Course Page and Home Page

* **Yousef Noufal** - Repsponsible for login and register part, worked on both api endpoint on the backend, database model refactor and even on the frontend part   

## Overview

The web application is divided into three main components: backend server, frontend client, and the database.


### Backend Server

The backend server is built using TypeScript, with the following dependencies:
- **Express.js**, which is a web framwork for Node.js used to build APIs and web applications. This make it easier for us to handle HTTP requests/respones 
- **JSON Web Token (jsonwebtoken)**, we have implemented a secuirty layer that are based on tokens. This library helps with generating the token and verification of it aslo. 
- **Sequelize**, to establish the connection to the db and run querys 

### Frontend Client 

The frontend client is developed using Vue.js and relies on the following dependencies:

- **Bootstrap CSS** – used for styling and designing the user interface components.
- **Axios** – used to send HTTP requests to the backend.
- **Vue Router** – used to define application routes and manage navigation history within the website.

### Database 

**PostgreSQL** is used as the database to store application data, including user accounts, courses, and reviews. The backend communicates with the database through Sequelize, which provides an abstraction layer for defining models and executing database queries.

### Deployment

The application is deployed using Docker. We build and image for the backend and frontend using a multi-stage dockerfile. The resulting Docker image is pushed to the Chalmers Container Registry on GitLab, from where it is deployed and run as a container. The application is hosted at: http://dat076.cse.chalmers.se:5004/

# Design

The system follows a Model–View–Controller (MVC) inspired architecture.
The Vue frontend is responsible for presenting the user interface and therefore represents the View layer.
The Express backend handles incoming requests and business logic, acting as the Controller layer.
The Sequelize models represent the Model layer and interact with the PostgreSQL database to store and retrieve application data.

### Component list

**1. CourseCard.vue**
- **Purpose**: Displays a summary card for a single course with basic information (code, name, average grade)
- **Props**: 
  - `course` (Course, required): Course object containing courseCode, courseName, and averageGrade
- **State**: None
- **Backend Calls**: None (receives data via props)

**2. CourseList.vue**
- **Purpose**: Main component for displaying a paginated grid of course cards and handling course navigation
- **Props**: None
- **State**:
  - `courses`: Array of Course objects (initially null)
  - `currentPage`: Current pagination page number (default: 1)
  - `coursesPerPage`: Number of courses to display per page (default: 9)
- **Backend Calls**:
  - `fetchCourses()`: GET `/course/all` - Fetches all courses on component mount
- **Child Components**: CourseCard

**3. Login.vue**
- **Purpose**: User authentication form for logging into the system
- **Props**: 
  None
- **Emits**: 
  - `change` (defined but not used)
- **State**:
  - `showError`: Boolean flag for error display
  - `errorInformation`: String containing error message
  - `loginSucc`: Boolean/string for success state
  - `email`: User email input
  - `password`: User password input
- **Backend Calls**:
  - `UserService.Login(email, password)`: POST `/auth/login` - Authenticates user and receives JWT token

**4. Register.vue**
- **Purpose**: User registration form for creating new accounts
- **Props**: None
- **Emits**: None
- **State**:
  - `registeredSucc`: Boolean indicating successful registration
  - `showError`: Boolean flag for error display
  - `errorInformation`: String containing error message
  - `name`: User name input
  - `email`: User email input
  - `password`: User password input
- **Backend Calls**:
  - `UserService.Register(email, password, name)`: POST `/auth/register` - Creates new user account

**5. Navbar.vue**
- **Purpose**: Navigation bar with search functionality and login link
- **Props**: None
- **State**:
  - `searchQuery`: String for search input
  - `courses`: Array of search results
  - `isSearching`: Boolean indicating search in progress
  - `showResults`: Boolean controlling search results dropdown visibility
- **Backend Calls**:
  - `getCourseByName(searchQuery)`: GET `/course/search?q={query}` - Searches courses by name

#### CoursePage Subcomponents

**6. CoursePage/CourseNotFound.vue**
- **Purpose**: 404 error page shown when a course doesn't exist
- **Props**: None
- **State**: None
- **Backend Calls**: None

**7. CoursePage/Description.vue**
- **Purpose**: Displays detailed course information (code, name, program, pass rate, average grade, rating)
- **Props**:
  - `course` (CourseWithReviews, required): Course object with associated reviews
- **State**: None
- **Backend Calls**: None (receives data via props)

**8. CoursePage/Review.vue**
- **Purpose**: Displays course reviews and provides interface for adding/deleting reviews
- **Props**:
  - `ReviewArray` (Review[], required): Array of review objects
  - `CourseCode` (string, required): Course code for the review
- **Emits**:
  - `refresh`: Emitted after adding or deleting a review to trigger parent refresh
- **State**:
  - `loginAlert`: Boolean for showing login warning
  - `failAlert`: Boolean for showing error alert
- **Backend Calls**:
  - `saveReview(newReview)`: POST `/course/saveReview` - Saves a new review (requires JWT authentication)
  - `deleteReview(review)`: DELETE `/course/deleteReview` - Deletes a review (requires JWT authentication)
### API specification

#### Users

**POST** `/auth/register` – register a user  
Request body: `{ email, password, name }`

- `200 OK` – Response body `{ msg }`
- `400 Unauthorized` – Response body `{ msg }` // wrong format
- `409 Unauthorized` – Response body `{ msg }` // conflict
- `500 Unauthorized` – Response body `{ msg }` // server error

**POST** `/auth/login` – login a user  
Request body: `{ email, password }`

- `200 OK` – Response body `{ token, msg }`
- `403 Unauthorized` – Response body `{ msg }` // wrong format
- `401 Unauthorized` – Response body `{ msg }` // login failed
- `500 Unauthorized` – Response body `{ msg }` // server error

---

#### Without login

##### Courses

**GET** `/course/all` – get all courses  
Request body: `{}` // no login needed

- `200 OK` – Response body `{ course: id, info: {} }`
- `Error` – Response body `{ msg }`

---

#### With login

##### Course

**GET** `/course/[courseCode]` – get reviews for a course

- `200 OK` – Response body `{ msg }`

**POST** `/course/[courseCode]/review` – submit or edit a review  
Request body: `{ token, reviewBody }`

- `200 OK` – Response body `{ msg }`
- `404 Not Found` – Response body `{ msg }` // course not found
- `500 Internal Server Error` – Response body `{ msg }` // server error

**DELETE** `/course/[courseCode]/review` – delete a review  
Request body: `{ token, courseCode }`

- `200 OK` – Response body `{ msg }`
- `404 Not Found` – Response body `{ msg }` // course not found
- `404 Not Found` – Response body `{ msg }` // existing review not found
- `500 Internal Server Error` – Response body `{ msg }` // server error

---


External API we’ll use can be found here:  
https://github.com/Fysikteknologsektionen/chalmers-course-stats/blob/main/API.md  

We will use this API to initially fill our database with courses later and maybe have an auto fetch every 2 months or so.

---

### Database schema 

![component-diagram](./docs/img/db-schema.png)

## Component Diagram
![component-diagram](./docs/img/component-diagram.png)



## Sequence Diagrams
The sequence diagrams illustrate the flow of interactions between the user, frontend, and backend. They provide an intuitive overview of how the system handles key operations such as saving a review and logging in, including authentication and data persistence.
### Save Review
![saveReview-sequence-diagram](./docs/img/saveReview-sequence-diagram.png)

### Login
![login-sequence-diagram](./docs/img/login-sequence-diagram.png)
# Testing

We use vitest for unit testing, and Postman for manual testing. The test cases for the backend can be found at `./server/test`. The frontend tests can be found at `./client/src/__tests__`.

