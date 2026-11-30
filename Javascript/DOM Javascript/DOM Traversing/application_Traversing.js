// closest target Elements self parent grand parent to HTML :
// first exemple :  
const contentactive = document.querySelector(".btn");
console.log(contentactive.closest(".wrapper")); // parent element btn
// second exemple : 
const content = document.querySelector(".wrapper");
console.log(content.closest("body")); // body
// Last exemple :
console.log(document.body.closes("html"));

// the second syntax About parent in Traversing : 

// parentNode target All parent even parent Document :
// first exemple : 
const element = document.querySelector(".btn");
console.log(element.parentNode); // type in output parent related to element
// Second exemple : 
const secondelement = document.querySelector(".wrapper");
console.log(secondelement.parentNode); // type in output parent related to element is body .
// last exemple : 
console.log(document.documentElement.parentNode);

// the third syntax About children in Traversing :

// childNodes target All children even parent HTML :
// exemple on childNodes :
