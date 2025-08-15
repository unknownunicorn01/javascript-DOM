let newBut=document.createElement("button");
newBut.innerText="click me";
let body = document.querySelector("body");
body.prepend(newBut);
newBut.style.backgroundColor="red";
newBut.style.color="white";

let paraEle=document.createElement("p");
paraEle.innerText="hellow world this is a paragraph";

body.append(paraEle);

paraEle.setAttribute("class","para");
console.log(paraEle.getAttribute("class"));
paraEle.setAttribute("class","para1");
console.log(paraEle.getAttribute("class"));
paraEle.setAttribute("class","para");
console.log(paraEle.getAttribute("class"));

paraEle.classList.add("para2");
paraEle.classList.remove("para");