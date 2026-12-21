---
title: Drohnenprojekt
description: An app to communicate with and steer a tello drone with a backend saving user data.
state: finished 
updatedDate: 12/20/2026
image: ../../assets/images/pixelIcons/drone.gif
---

## Summary
The Drohnenprojekt is a project which I developed in a team consisting of 3 people, one being my Diplomarbeit partner. It's about developing an app to steer a tello drone. A link to the Github Repo might be added in a few days, I need to talk to my team members first.

## Key Technologies
Python, Postgresql, SQLAlchemy + Pydantic, Vue.js, FastAPI, Websockets

## Technical Briefing
In this Project the Users Frontend connects to a server(the users device itself or a laptop in the Network), which then communicates with the drone. This was done to clearly separate concerns, furthermore the drone only offered a package for communication in python. The Backend was a middleman between the Frontend and the drone and also offered various Endpoints for Database Operations. The Frontend had following functionalties: The user could steer a connected drone, record and save videos locally or on the server, record and save flown routes as well as activate AI person recognition.

## My Part
In this project I took on the Backend as well as the login(Front and Backend). In the Backend, my task was implementing the API and Database. The Database was done with the help of SQLAlchemy. The more interesting part is the API. Besides from standard REST Endpoints, I used a Websocket for the first time, because a fast way to communicate between frontend and the drone was needed. Another very interesting part was the Authentication of the User in the Backend, which was done using a JWT. Lastly, I developed and designed the Login and Registration page for the User with vue.js.

## What I learned/want to learn
The main parts I learned are following: The main principle of Scrum and working in a team using agile Project Planning, with daily Scrums and the definition and evaluation of user stories. Some of the technical things I learned are: Developing a API-Database Backend with Python using SQLAlchemy and FastAPI, with Pydantic as a Validator. I learned when to use Websockets and when to use standard REST Endpoints, and what the pros and cons of websockets are. While developing the API, I learned why it's important to secure Endpoints from unwanted access and how to do so with a JWT Authorisation Token. Keeping in mind to secure the database against SQL-injection is important, which is why we let the ORM handle this for us in this project. Lastly I learned the main principles of programming using vue/vite, how files are structured and how emit structures work.