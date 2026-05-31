let items = [];  //we need to first learn how to display item on the screen, assuming we have some items inside the array
const itemsDiv = document.getElementById("items")// this is where we want to render the items
const input = document.getElementById("itemInput")
const storageKey = "items"






function renderItems (){
itemsDiv.innerHTML = null; //clearing all initial items that could have been in this div before we add
//  new items
 
  items.forEach((item, idx) => {
    const container =document.createElement("div")
    container.style.marginBottom = "10px"

//created text element
    const text = document.createElement("p")
    text.textContent = item;
    text.style.display = "inline"
    text.style.marginRight = "10px"

    const button = document.createElement("button")
    //inline styles for button
    button.textContent = "Delete"
    button.style.backgroundColor = "red"
    button.style.color = "white"
    button.style.border = "none"
    button.style.padding = "5px 10px"

    
    button.onclick = () => removeItem(idx)
    button.style.cursor = "pointer"
    button.style.borderRadius = "5px"

    container.appendChild(text)
    container.appendChild(button)
    itemsDiv.appendChild(container)

    
})
}




function saveItems (){
    const stringItems = JSON.stringify(items)
     console.log(items)
    localStorage.setItem(storageKey, stringItems)
   
} // we will use local storage; never store any sensitive data on local storage/ client side and reload everytime you open this website. we can only store specific value like strings, numbers

function loadItems() {
    const oldItems = localStorage.getItem(storageKey);
    if (oldItems) {
        items = JSON.parse(oldItems);
        if (!Array.isArray(items)) items = [];  // Safety check
    }
    renderItems();
}


   function addItem (){
    const value = input.value;
    if(!value){
        alert ("input cannot be empty")
    return
    } 
    
    items.push(value)
    renderItems()
    input.value = ""
    saveItems()// calls function whenever an item is added
}


function removeItem (idx){
    items.splice(idx, 1)       //splice removes items of a specific index
    renderItems()
    saveItems()// saves whenever an item is deleted
}

document.addEventListener("DOMContentLoaded", loadItems) // adding event listener that listens to an event( loaded all the html on the screen), once it does that it loads item on the screen






