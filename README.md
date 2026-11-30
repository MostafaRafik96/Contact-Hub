# ContactHub

A modern web application for managing contacts, with no physical address book required. Add, update, and delete contacts, search by name, phone, or email, and keep your most important people in a Favorites list. Your data is saved in the browser, so it's still there after a reload.

# Project Overview

This project takes care of that task with a simple, browser-based contact management. No server or account is required because everything operates locally and your contacts are kept in localStorage..

# The project was built to practice core web development concepts:

DOM manipulation to render and update the contact list dynamically
Form validation to make sure data is entered correctly before it's saved
Objects to store the details of each contact
Arrays to hold the full list of contacts and the Favorites list
localStorage to persist data between page reloads
Features
Add, update, and delete contacts
Search contacts by name, phone number, or email
Add or remove contacts from a Favorites list
Call a contact with one click using a tel: link
Send an email with one click using a mailto: link
Validates input before saving, including name, phone, and email format
Data persists across page reloads

# How It Works
Every contact is stored in an array that is saved to localStorage as JSON whenever it is modified.
The application reads the stored array and renders it when the page loads.
By determining if the query matches a contact's name, phone number, or email address, search filters the array.


# Technologies Used
JavaScript for the logic and localStorage persistence
HTML, CSS, and Bootstrap for the UI


