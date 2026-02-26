//...............................BOM & DOM....................................

// The JavaScript window object represents the current browser window or tab that is open in a web browser. It is a global object that provides access to various properties and methods related to the browser window.
//  BOM vs. DOM
// BOM (Browser Object Model):....... Handles everything outside the document (window, tabs, URL, browser history).
// DOM (Document Object Model):......... Handles the content inside the HTML document itself.
// Note:..... 
// The document object is a child of the window object, meaning the DOM is actually a subset of the BOM

// .................................The DOM Tree....................................

// When a web page loads, the browser creates a tree-like representation of the HTML document.
// Each part of the document are nodes in the tree:

//....What is node
//.........Type of nodes
        // element nodes,
        // text nodes, 
        // comment nodes

//.........childNodes vs children
        // childNodes returns child nodes (element nodes, text nodes, and comment nodes).
        // children returns child elements (not text and comment nodes).

//.....................................DOM API..........................................
                        // (Application Programming Interface)

// The DOM API (Application Programming Interface) is a set of Methods and Properties that allow JavaScript to change the content, structure, and style of any HTML elements.

//  =>  The DOM API        is a standard for how to get, change, add, or delete DOMelements.
//  =>  JavaScript        is the language used in browsers to access the DOM through the API.
//  =>  An API Method        is an Action that you can do on an HTML element.
//  =>  An API Property        is a Value that you can access on an HTML element.


// ............HTML DOM API Abilities
// The DOM API provides us with the ability to:

// ...Find and select elements
// ...Change element content and attributes
// ...Add, remove, or modify elements
// ...Change CSS styles
// ...Add event listeners to react to user input



