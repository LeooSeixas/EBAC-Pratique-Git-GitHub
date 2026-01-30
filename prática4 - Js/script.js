function calculate(){
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if (weight == "" || height == ""){
        alert("Preencha os campos!");
        return;
    }

    let imcValue = weight / (height * height);

    document.getElementById("result").textContent = imcValue.toFixed(2);

    if (imcValue < 18.5){
        document.getElementById("classImc").textContent = "Menor que 18,5 indica: Abaixo do peso"
        document.getElementById("result").style.color = "#b3ff00";
    } else if (imcValue >= 18.5 && imcValue < 25){
        document.getElementById("classImc").textContent = "Entre 18,5 e 24,99 indica: Peso normal"
        document.getElementById("result").style.color = "#2ECC71";
    } else if (imcValue >= 25 && imcValue < 30){
        document.getElementById("classImc").textContent = "Entre 25 e 29,99 indica: Pré-obesidade"
        document.getElementById("result").style.color = "#F1C40F";
    } else if (imcValue >= 30 && imcValue < 35){
        document.getElementById("classImc").textContent = "Entre 30 e 34,99 indica: Obesidade pouco elevada"
        document.getElementById("result").style.color = "#ff6600";
    } else if(imcValue >= 35 && imcValue < 40){
        document.getElementById("classImc").textContent = "Entre 35 e 39,99 indica: Obesidade elevada"
        document.getElementById("result").style.color = "#ff1900";
    } else if (imcValue >= 40){
        document.getElementById("classImc").textContent = "Entre 40 e acima indica: Obesidade muito elevada"
        document.getElementById("result").style.color = "#700b00";
    }
}

function clean(){
    document.getElementById("result").textContent = "Seu resultado aparecerá aqui";
    document.getElementById("result").style.color = "black";
    document.getElementById("classImc").textContent = "Sua classificação aparecerá aqui";
}