let mudoumanualmente = false;

function carregar(){
    let horadia = document.getElementById('msg');
    let imagem = document.getElementById('imagem');
    let data = new Date();
    let horas = data.getHours();
    let minutos = data.getMinutes();
    let segundos = data.getSeconds();

    horadia.innerHTML = `agora são ${horas}h ${minutos}min ${segundos}s`;

    if (!mudoumanualmente) {
        if (horas >= 0 && horas < 12){
            imagem.src = "assets/amanhecer.png";
            document.body.style.backgroundColor = '#fff4e7'; 
        } else if (horas >= 12 && horas < 18) {
            imagem.src = "assets/entardecer.png";
            document.body.style.backgroundColor = '#b9846f'; 
        } else {
            imagem.src = "assets/anoitecer.png";
            document.body.style.backgroundColor = '#515154'; 
        }
    }
}

function mudarperiodo() {
    let imagem = document.getElementById('imagem');
    let horadia = document.getElementById('msg');
    let imagematual = imagem.src;

    mudoumanualmente = true;

    if (imagematual.includes("assets/amanhecer.png")) {
        imagem.src = "assets/entardecer.png";
        document.body.style.backgroundColor = '#b9846f';
        horadia.innerHTML = "mudou para o período da tarde!";
    } 
    else if (imagematual.includes("assets/entardecer.png")) {
        imagem.src = "assets/anoitecer.png";
        document.body.style.backgroundColor = '#515154';
        horadia.innerHTML = "mudou para o período da noite!";
    } 
    else {
        imagem.src = "assets/amanhecer.png";
        document.body.style.backgroundColor = '#fff4e7';
        horadia.innerHTML = "mudou para o período da manhã!";
    }
}

setInterval(carregar, 1000);