//create box
//appending function
//create squares
//remove squares from box
//add squares to box
//change colors on hover
//generate random colors
//change grid size

generateSketch();


function generateSketch(){
    createFrame();
    createSquares(16);
    changeColorsOnHover();
    resetAllColors();
    changeGridSize();

}

function append(parentDiv,ChildDiv){
parentDiv.appendChild(ChildDiv);
}//helper function

function createContainerAndChildren(parentElement,parentClass,arrayOfChildElements,arrayOfChildClasses){
    const parentElem=document.createElement(parentElement);
    parentElem.classList.add(parentClass);
    let body=document.querySelector("body");
    body.appendChild(parentElem);
    let childElem;
    let position;
    let classNaming;
    arrayOfChildElements.forEach(childElement=>{
            position=arrayOfChildElements.indexOf(childElement);
            classNaming=arrayOfChildClasses[position];
            childElem=document.createElement(childElement);
            childElem.classList.add(classNaming);
            childElem.classList.add(`${parentClass}-child`);
            parentElem.appendChild(childElem);
    });

}//utility function

function createFrame(){
    
   createContainerAndChildren("div","gridBody",["sketch-pad","button","div"],["sketch-pad","reset-button","grid-sizing-panel"]);
   createContainerAndChildren("div","grid-sizing-controls",["input","button"],["grid-size","set-grid-size"]);

   const resetButton=document.querySelector(".reset-button");
   resetButton.textContent="Reset";

    const setGridSize=document.querySelector(".set-grid-size");
    setGridSize.textContent="Change Grid Size";

    const gridSizeValue=document.querySelector(".grid-size");
    gridSizeValue.setAttribute("type","number");
    gridSizeValue.setAttribute("min","2");
    gridSizeValue.setAttribute("max","100");
    gridSizeValue.value=16;
    gridSizeValue.setAttribute("step","2");
    gridSizeValue.setAttribute("aria-placeholder","Change Grid Size");

    const sketchBody=document.querySelector(".container");
    const sketchPanel=document.querySelector(".gridBody");
    const SizeControlsPanelParent=document.querySelector(".grid-sizing-panel");
    const SizeControlsPanelChild=document.querySelector(".grid-sizing-controls");
   
    sketchBody.appendChild(sketchPanel);
    SizeControlsPanelParent.appendChild(SizeControlsPanelChild);

}

function resetAllColors(){
const reset=document.querySelector(".reset-button");
reset.addEventListener("click",()=>{
        const squares=document.querySelectorAll(".square");
        squares.forEach(square=>{
            square.style.backgroundColor="white";
        });
    });
}

function createSquares(value){
         const grid=document.querySelector(".sketch-pad");
   for(i=1; i<value*value+1; i++){
    const square=document.createElement("div");
    square.classList.add("square");
    square.style.backgroundColor="white"
    square.style.width=`${100/value}%`;
    square.style.height=`${100/value}%`;
    grid.append(square);
    }
}
function removeSquares(){
const squares=document.querySelectorAll(".square");
squares.forEach((square)=>{
        square.remove();
    });
}

function changeColorsOnHover(){
const squares=document.querySelectorAll(".square");
squares.forEach((square)=>{
        square.addEventListener("mouseenter",(e)=>{
            e.target.style.backgroundColor=generateRandomColors();
        });
    });
}
function generateRandomColors(){
    let red= Math.floor(Math.random() * (250- 0 + 1)) + 0;
    let blue= Math.floor(Math.random() * (250- 0 + 1)) + 0;
    let green= Math.floor(Math.random() * (250- 0 + 1)) + 0;
    return `rgb(${red}, ${blue}, ${green})`;
}
function changeGridSize(){
const gridSize=document.querySelector(".set-grid-size");
const gridSizeValue=document.querySelector(".grid-size");
        gridSize.addEventListener("click",(e)=>{
            removeSquares();
            createSquares(gridSizeValue.value);
            changeColorsOnHover();
        });
}





