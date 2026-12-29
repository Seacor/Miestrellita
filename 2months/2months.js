

const finalMessage = `
Para ti, mi estrellita ♡

Feliz dos meses corazón,
aunque para mí se siente como si llevaramos más tiempo jsjs.

Te quiero con todo mi corazón,
eres alguien demasiado especial para mí.

Espero que sigamos siendo muy felices juntos mi vida,
que podamos entendernos y crecer juntos.
Eres alguien que me hace sonreir y alborotas a mi pequeño corazón 
que solo esta lleno de amor hacia a ti, sigo sin entender como pasaron
las cosas tan rápido pero me alegro de todo lo que ha sucedido y 
anhelo con todo mi corazón seguir viendo nuestra historia mi amor
y feliz por el incio de muchos más meses juntos
Con cariño y muchisimo amor tu novia♡
Pd. Espero que te guste mi vida linda y que sepas que pense en ti todo el tiempo en que la hice 
y que sigo pensando en ti corazón,gracias por ser parte de mi vida y permitirme ser parte de la tuya
te mando un abrazo y un beso,aunque quisiera dartelos :(,
`;


const messageElement = document.getElementById("message");
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");


let index = 0;

function typeMessage() {

    if (index < finalMessage.length) {

        messageElement.textContent += finalMessage[index];

        index++;

        setTimeout(typeMessage, 45);

    }

}



function playMusic() {

    music.play()
        .then(() => {
            musicButton.style.display = "none";
        })
        .catch(error => {
            console.log("No se pudo reproducir la música:", error);
        });

}



window.onload = () => {

    typeMessage();

    music.play().catch(() => {

        musicButton.style.display = "block";

    });

};
