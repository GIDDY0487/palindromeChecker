const input = document.getElementById("input");
const btn = document.getElementById("btn");

function reverse_string (str){
    return str.split("").reverse().join("")
}

btn.addEventListener("click", function () {
    let value = input.value;
    const reverse = reverse_string(value)
    if (value === "") {
        alert("Please enter a word!");
        return;
    }
    if (reverse === value){
        alert( "P A L I N D R O M E");
    } else{
        alert("N O T  P A L I N D R O M E!")
    }

    input.value = "";
    
});
