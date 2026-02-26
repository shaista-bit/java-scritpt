//..................................DOM manipulation......................................


// DOM manipulation is the process of using JavaScript to dynamically add, remove, modify, or rearrange elements, content, and styles within a webpage. This is made possible by the Document Object Model (DOM), a programming interface that represents the HTML document as a tree of objects (nodes) that a scripting language can interact with. 

// ................DOM manipulation Key Techniques and Methods.....................
// Manipulating the DOM generally involves the following steps using built-in browser APIs: 
                        // 1. Selecting(searching) Elements methods
                        // 2. Modifying Content and Attributes methods
                        // 3. Creating and Deleting Elements
                        // 4. Handling Events

                        

//..........[[[[[[[     1. Selecting(searching) Elements methods        ]]]]]]]. ..........
  

        // First, you need to select the element(s) you want to manipulate. 



//........1-  Methods for Selecting a Single Element
                    //    =>  document.getElementById(id)
                    //    =>  document.querySelector(selector)

//........2-  Methods for Selecting Multiple Elements (Collections)
                    //    =>  document.getElementsByClassName(className)
                    //    =>  document.getElementsByTagName(tagName)
                    //    =>  document.getElementsByName(name)
                    //    =>  document.querySelectorAll(selector)
//.......3-  DOM Traversal(Navigation) Properties

        //DOM traversal properties in JavaScript are used to navigate the hierarchical, tree-like structure of an HTML document, allowing access to related nodes (parent, child, and sibling nodes).
        // These properties can be categorized based on their function:

//===> -1       Accessing """{{{{{{{    nodes   }}}}}}}"""

        //-1...Parent Node Properties:------
                // "parentNode":         
                                // Returns the parent node of a specified element. This can be an element node, a document node, etc.

        //-2...Child Node Properties:-----
                // "childNodes":         
                                //  Returns a live NodeList of all child nodes of a given  element, including element nodes, text nodes (e.g., whitespace between elements), and comment nodes.
                // "children":           
                                //  Returns an HTMLCollection of only the element child nodes, which is often cleaner for navigating the structure.
                // "firstChild":         
                                //  Returns the first child node of an element (can be a text node).
                // "lastChild":          
                                //  Returns the last child node of an element (can be a text node).
                // "firstElementChild":  
                                //  Returns the first element child, ignoring text and comment nodes.
                // "lastElementChild":   
                                //  Returns the last element child, ignoring text and comment nodes.
        //-3...Sibling Node Properties:-----
                // "nextSibling":        
                                //  Returns the next node at the same tree level (can be a text node).
                // "previousSibling":    
                                //  Returns the previous node at the same tree level (can be a text node).
                // nextElementSibling: 
                                //  Returns the next element sibling, ignoring text and comment nodes.
                // previousElementSibling: 
                                // Returns the previous element sibling, ignoring text and comment nodes.

//===> -2       Accessing only """{{{{{{{      only Element nodes   }}}}}}}"""

        // Key Distinction (IMP)
                /*The main difference is between properties that include all node types (ending in Child or Sibling) and those that only include element nodes (ending in ElementChild or ElementSibling). Using the ...Element properties often leads to cleaner code when only HTML elements are of interest.*/
        //Ex:
                //   =>  parentElementNode
                //   =>  childElementNodes[nodenumber]
                //   =>  firstElementChild
                //   =>  lastElementChild
                //   =>  nextElementSibling
                //   =>  previousElementSibling

                   

//===> -3  {{{  Table }}} navigation
//===> -4    {{{  matches,closest & contain methods   }}}(some more DOM methods)



//..........[[[[[[[     2. Modifying Content and Attributes methods        ]]]]]]]. ..........


        // Once an element is selected, you can change its properties. 




//..........[[[[[[[     3. Creating and Deleting Elements        ]]]]]]]. ..........

        // You can dynamically add or remove elements from the page.





//..........[[[[[[[       4. Handling Events                ]]]]]]]. ..........

        // DOM manipulation is often triggered by user actions, which are managed using event listeners. 