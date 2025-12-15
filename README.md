\# **Todo list App (vanilla JavaScript)**

A clean and functional **Todo list application** built with **pure(vanilla) JavaScript.**

this project focuses on **DOM** manipulation, event handling and data persistence using **LocalStorage**







**## live demo**

Currently unavailable. You can clone the repository and run it locally.



&nbsp;



\## **features**

 **-**add items to the list

&nbsp;-remove item

&nbsp;-edit an existing item without reloading the page

&nbsp;-save automatically items so they remain after refreshing the page







**## technologies used** 

**HTML5:**

Used for structuring the  page layout, defining the input form, buttons and rendering the list of todo items.



**CSS3:** 

Used for styling the interface, button interactions and overall user experience.



**JavaScript(Vanilla):**

Used to handle the core application logic, including DOM manipulation, event listeners for user interactions and implementing CRUD operations(create, read, update, delete) on todo items. 



**LocalStorage API:** 

used to persist application data in the browsers, ensuring that data remain even after refreshing page







**## project structure**

|\_\_\_ index.html
|\_\_\_ index.CSS
|\_\_\_ script.js

|\_\_\_ README.md







**## how it work** 

1. Adding todo:
   - user enters text in input field 
   - each todo is stored as an object 
   - the todo is rendered dynamically and saved to LocalStorage 
2. Editing a todo:
   - clicking the edit button and fills the input text
   - the "add" button switches to edit mode
   - changes are updated in: 
     - DOM 
     - LocalStorage
3. Deleting a Todo:
   - clicking "remove" deletes the todo form:
     - DOM
     - LocalStorage
4. Data persistence:

&nbsp;  - todos are saved in the browser using LocalStorage

&nbsp;  - data automatically loaded when the page refreshes







**## key concepts practiced:**

   **-** DOM manipulation(createElement, appendchild, dataset)

&nbsp;  - event delegation

&nbsp;  - working with localstorage

&nbsp;  - Array methods (map, filter, foreach)

&nbsp;  - clean and reusable functions






**## possible improvements:**

&nbsp;  - convert project to react

&nbsp;  - add drag and drop sorting

&nbsp;  - add state for items (todo, doing, done)

&nbsp;  - make categories for todos

&nbsp;  - improve UI/UX






**## Author**



 **Mohammadreza Ashouri**

&nbsp;Front-End Developer

&nbsp;

&nbsp; **. GitHub: https://github.com/Rezafirmm**

  **. LinkedIn: https://www.linkedin.com/in/mohammadreza-ashouri-tostani-338098312/**





**License**

**## License**

**This project is open-source and available under the \[MIT License](https://opensource.org/licenses/MIT).**





