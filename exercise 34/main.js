const list = document.querySelector('#list')
function addItem(){
    const newItem = document.createElement('li')
    for(let i=0; i<list.children.length; i++){
        newItem.textContent = 'item ' + (list.children.length)
    }
    list.appendChild(newItem)
    }
function removeItem(){
    if(list.lastChild){
        list.removeChild(list.lastChild)
    }else{
        alert('no item to remove')
    }
}