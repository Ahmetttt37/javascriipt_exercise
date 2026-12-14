
function changeImage(){
    const image = document.querySelector('#image')
    const newImage = prompt('enter new image url')
    const borderColor = prompt('enter new border color')
    const borderRadius = prompt('enter new border radius')
    const imageWidth = prompt('enter new imageWidth')
    const imageHeight = prompt('enter new imageHeight')


    image.setAttribute('src', newImage);
    image.style.border = `5px solid ${borderColor}`;
    image.style.borderRadius = `${borderRadius}px`;
    image.style.width = `${imageWidth}px`;
    image.style.height = `${imageHeight}px`;
}