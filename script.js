
//var gradosCelsius;
//typeof gradosCelsius
//
//var gradosFahrenheit = (gradosCelsius * 9/5) + 32
//var gradosKelvin = gradosCelsius + 273.15 

while(true){
    var gradosCelsius = Number(prompt("Agrega la temperatura en grados celsius"))


    if(isNaN(gradosCelsius)){
      alert("Error vuelve a ingresar la temperaturaen celsius con numero")  
    }else{
        var gradosFahrenheit = (gradosCelsius * 9/5) + 32
        var gradosKelvin = gradosCelsius + 273.15 
        console.log("Grados Kelvin: " + gradosKelvin);
        console.log("Grados Farenheit: " + gradosFahrenheit);
        break;
    }
}
