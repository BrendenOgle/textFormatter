let html = ""
let output = document.getElementById("outputText")
let response = document.getElementById("textArea")
let charCount = document.getElementById("charCount")

// function to make all the letters in every word uppercase
function upperCase(){
    let text = response.value
    html = `
        ${text.toUpperCase()}
    `
    output.innerHTML = html
}  

// function to make all the letters in every word lowercase
function lowerCase(){
    let text = response.value

    html = `
        ${text.toLowerCase()}
    `
    output.innerHTML = html 
}

// function to capitalize the first letter of each word
function capitalizeWords(){
    let text = response.value
    let array = text.split(" ")
    /* console.log(array) */
    let updatedArray = array.map(word => word.charAt(0).toUpperCase() + word.slice(1),)
    let updatedText = updatedArray.join(" ")
    
    html = `
        ${updatedText}
    `
    output.innerHTML = html
}

// function to remove any extra spaces
function removeExtraSpaces(){
    let text = response.value.trim()
    output.innerHTML = text
}

// function to replace any word
function replaceWords(){
    let text = response.value
    array = text.split(" ")
    let replace = prompt("What word do you want to replace: ")
    let replacement = prompt("What word do you want to replace that word with: ")
    for(let i = 0; i < array.length; i++){
        if(array[i] == replace){
            array[i] = replacement
        }
    }
    let updatedText = array.join(" ")

    html = `
        ${updatedText}
    `
    output.innerHTML = html
}

// function to count the amount of characters in the response
function countCharacters(){
    let text = response.value
    let characters = 0
    for(let i = 0; i < text.length; i++){
        characters++
    }
    html = `
        Character Count: ${characters}
    `
    output.innerHTML = text
    charCount.innerHTML = html
}