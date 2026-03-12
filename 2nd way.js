const input = document.querySelector('.MyResult');


function Delete(){
    input.value = "";
}

function Deleteone(){
    input.value = input.value.slice(0, -1);
}


function calculate(NewValue){
    input.value += NewValue
}


function Answer(){
    const a = input.value;
    try{
        const b = Function("return " + a)();
        input.value = b;
    }catch{
        input.value = 'Error';

    }
}