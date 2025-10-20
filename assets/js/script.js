// exo 1
console.log("hello");

// exo2
const a = 2;
const b = 3;

// exo 3

function Sub(){

   let result = a-b


   return(
    console.log(result)
   )
}

Sub();

// exo4


function isAdult(){
    const age = 18;

    if (age >= 18){
        console.log("Majeur");
    }else{
        console.log("Mineur");
    }

}
isAdult();

// exo5

function Check(){

    let a = "";
   if(a>0){
    console.log("Positif")
   }else{
    console.log("Negatif")
   }
}

Check();


// exo 6
function isEven(){

    let number = 4;
    if (number %2 == 0){
        console.log("Pair")
    }else{
        console.log("impair")
    }
}

isEven();

// exo 7 retourner le plus grand de deux nombre

function maxNumber(){

    const a = 4;
    const b = 7;

    if (a > b ){
        console.log(a)
    }if (b>a) {
        console.log(b)
    }
}

maxNumber();