---
title: Indoor Navigation App
description: An app which determines the position of a users phone inside a building via BLE beacons. The Diplom-Arbeit project of me and my partner.
state: ongoing 
updatedDate: 12/20/2026
image: ../../assets/images/pixelIcons/localisation.gif
---

## Summary
The Indoor Navigation project is our Diplomarbeit which we currently develop in partnership with Doppelpack Werbeagentur OG. A link to the github repo may be added after finishing the project, but for now it will stay private.

## Key Technologies
React, React Native, Typescript, Express.js, PrismaORM, MariaDB, Zod.

## Technical Briefing
The project consist of a Backend and "two" Frontends. The Backend supplies all the necessary API operations for getting and saving data in the underlying database. The frontends are: A React-Native User app and a CMS for Admins to easily create configuration for their museum.

## My Part
In this project I took on two big tasks: Developing the Backend and the Admin CMS. In the Backend some of my Tasks were: 
- Working out and implementing a database schema.
    - As a database I used MariaDB, because that's the db our Doppelpack recommended.
    - For this I used Prisma ORM, especially because of its good migration possibilities
- Implementing the API
    - The API was made using Express.js because of its flexibilty and since it's a relatively small project(from an economic perspective) it fit very well.
- Implementing the Admin Interface
    - For now I haven't started the admin interface, but I plan on using prismic.io, which is a tool for creating a CMS with React

## What I learned/want to learn
From this project I want to learn several things. First of all, this is my first project where I am working with an external partner, which is very different from working in a school context. When in school, the projects only determined our grade, whereas now a good result is also important to satisfy our partner. Second of all I am learning to learn how to properly reason technological decision, because for the Diplomarbeit this is important. Lastly, I am expanding my own programming knowledge working with the packages around the Frameworks and Technologys stated above.