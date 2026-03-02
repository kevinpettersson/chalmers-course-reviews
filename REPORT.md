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
5. [Overview](#overview)
6. [Design](#design)
7. [Sequence Diagrams](#sequence-diagrams)
8. [Testing](#testing)

## Introduction


## Scope


## Definitions

- **API**: Application Programming Interface, a set of rules and protocols for building and interacting with software applications.

## References

- [Bootstrap CSS](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

## Overview

*NAME* is built using a MVC architecture and is divided into three main components: the backend server, the frontend client, and the database.

![overview](.png)

### Backend Server

The backend server is built using TypeScript, with the following dependencies:
- Spring Web: for building RESTful web services.
- Spring Data MongoDB: for interacting with MongoDB.
- Jackson: for JSON serialization and deserialization.

### Frontend Client 

The frontend client is built using Vue.js, with the following dependencies:
- Bootstrap CSS: for styling the components.

### Database 

PostgreSQL is used as the database to store user data, including 

### Deployment

We dockerize the backend and frontend, then use Docker Compose to combine the two services. This allows us to deploy the application as a single unit, making it easier to manage and scale.

The image is stored on GitLab Container Registry, and we use GitLab CI/CD to automate the deployment on render.com, a cloud platform for hosting applications.

## Design

The dasdasd backend revoles around the following components:

- **Router**: Handles incoming HTTP requests and delegates the processing to the service layer.
- **Model**: Represents the data structure of the application. Here we add features like etc.
- **Repository**: Interacts with the MongoDB database to store and retrieve calendar data.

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