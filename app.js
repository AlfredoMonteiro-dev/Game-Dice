let randomNumber1 =  Math.floor(Math.random()*6) + 1

let radomDiceImg = 'dice' + randomNumber1 + '.png' //dice2.png

let radomImgSource = 'img/' + radomDiceImg //img/dice2.png

let img1 = document.querySelectorAll('img')[0]

img1.setAttribute('src', radomImgSource)

//o segundo foi feito com concatenação 

let randomNumber2 = Math.floor(Math.random()*6) + 1

let radomImgSource2 = 'img/dice' + randomNumber2 + '.png'

document.querySelectorAll('img')[1].setAttribute('src', radomImgSource2)

if(randomNumber1 > randomNumber2){
    document.querySelector('h1').innerHTML = '🏆 Jogador 1 ganhou!'   
} else if(randomNumber2 > randomNumber1){
    document.querySelector('h1').innerHTML = '🏆 Jogador 2 ganhou!'   
}else{
    document.querySelector('h1').innerHTML = 'Empate!'
}