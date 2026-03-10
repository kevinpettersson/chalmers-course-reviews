# Software Design Document - TimeBridge

## Group 4
Simon Johansson - @josi \
Kevin Petterson - @kevinpet \
Felix Tan - @felixta \
Yousef Noufal - @yousefn

## Table of Contents 

1. [Introduction](#introduction)
2. [Scope](#scope)
3. [Definitions](#definitions)
4. [References](#references)
5. [User manual](#user-manual)
5. [Overview](#overview)
6. [Design](#design)
7. [Sequence Diagrams](#sequence-diagrams)
8. [Testing](#testing)

## Introduction
Students are constantly searching for courses to take, and many of us look up information about courses before enrolling in them. However, it can sometimes be difficult to find feedback from students who have previously taken a course. Another related issue is that students often want to know how many students have passed a course in the past. Although this information already exists, we have integrated it into our solution to make it easier to access and use.

Our idea is essentially a forum where students can post reviews about courses offered on campus. These reviews would be connected to specific courses, allowing other students to read about previous experiences before deciding whether to take the course.

## Scope


## Definitions

- **API**: Application Programming Interface, a set of rules and protocols for building and interacting with software applications.

## References

- [Bootstrap CSS](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Axios](https://v2.vuejs.org/v2/cookbook/using-axios-to-consume-apis.html?redirect=true) 


## User manual
This are the steps you need to take to install the project
### database 
Is running in a contain with a databse 
### frontend
- cd frontend 
- npm install 
- npm run dev 
### backend 
add .env with JWT token and db string with this format, 
DB_URL=postgres://postgres@localhost:5432/mydb
JWT_SECRET=674a103e12371fb38bc90a91e2e0e229
- npm install 
- npm run dev 

Its possible to run the project in a docker contain, to do that follow the guider here ...-> link 
[Guide](./README.md)
 


## Responsibilities 
We have worked on deferent parts of the code, but some people had more focus on some topic more than other and here is some repsonbile part 
Simon Johansson - 
Kevin Petterson - 
Felix Tan - 
Yousef Noufal - was reposnbile login and register part, worked on both api endpoint on the backend, database model refactor and even on the frontend part   

## Overview

*NAME* is built using a MVC architecture and is divided into three main components: the backend server, the frontend client, and the database.

![overview](.png)

### Backend Server

The backend server is built using TypeScript, with the following dependencies:
- Express.js, which is a web framwork in Node.js for building API and web applications. This make it easier for us to handle HTTP requests/respones 
- Jsonwebtoken, we have implemented a secuirty layer that are based on tokens. This library helps with generating the token and verification of it aslo. 
- Sequelize, to establish the connection to the db and run querys 

### Frontend Client 

The frontend client is developed using Vue.js and relies on the following dependencies:

- Bootstrap CSS – used for styling and designing the user interface components.
- Axios – used to send HTTP requests to the backend.
- Vue Router – used to define application routes and manage navigation history within the website.

### Database 

PostgreSQL is used as the database to store user data, including 

### Deployment

We dockerize the backend and frontend, then use Docker Compose to combine the two services. This allows us to deploy the application as a single unit, making it easier to manage and scale.

The image is stored on GitLab Container Registry, and we use GitLab CI/CD to automate the deployment on render.com, a cloud platform for hosting applications.

## Design

The backend structure:

- **Router**: Handles incoming HTTP requests and delegates the processing to the service layer.
- **Model**: Represents the data structure of the application. Here we add features like etc.
- **Repository**: Interacts with the MongoDB database to store and retrieve calendar data.

The frontend structure:

- **Service**: Handelse communication between backend and frontend.
- **Router**: Handles vue routing on the frontend.
- **Views** Here is the views the website has
- **Components** here is the components parts that builds the views.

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



For more detail, a representation of the model is shown below:

![model](.png)

and the important aspects of the event handling of the model are:

![event](.png)


# Sequence Diagrams

The MVP of TB is the ability to .... The sequence diagrams below illustrates this process.

## Register

The user ...

![upload-calendar](.png)

## Login

The user ...

![edit-calendar](.png)

## Save Review

The user ...

![export-calendar](.png)

# Testing

We use vitest for unit testing, and Postman for manual testing. You can find the test cases in the `test` directory of the backend application.