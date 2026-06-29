let number = window.prompt("ENTER A NUMBER : ");
for (let i = 1 ; i <= number ; i++) {

    if (i%3 ==0 && i%5 ==0 ) {
        document.write( "FizzBuzz / ") ;
    } else if (i%5 == 0) {
        document.write( "Buzz / ") ;
    } else if (i%3 ==0  ){
        document.write ("Fizz / ") ;
    }else {
        document.write(i + " / ") ;
    }

    
}


