const display = document.getElementById("display");

// add value
function appendValue(value){
    display.value += value;
}

// clear screen
function clearDisplay(){
    display.value = "";
}

// delete last number
function deleteLast(){
    display.value = display.value.slice(0,-1);
}

// calculate result
function calculate(){
    try{
        display.value = eval(display.value);
    }catch{
        display.value = "Error";
    }
}

// keyboard support
document.addEventListener("keydown", function(e){
    if("0123456789+-*/.%".includes(e.key)){
        appendValue(e.key);
    }
    else if(e.key === "Enter"){
        calculate();
    }
    else if(e.key === "Backspace"){
        deleteLast();
    }
});

// live clock
setInterval(()=>{
    const now = new Date();
    document.getElementById("clock").innerText =
    now.toLocaleTimeString();
},1000);