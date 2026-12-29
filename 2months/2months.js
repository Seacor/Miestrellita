

const finalMessage = `
Para ti, mi estrellita ♡

Feliz dos meses corazón,
aunque para mí se siente como si llevaramos más tiempo jsjs.

Te quiero con todo mi corazón,
eres alguien demasiado especial para mí.

Espero que seamos muy felices juntos mi vida,
que podamos entendernos y crecer juntos.
Eres alguien que me hace sonreir y alborotas a mi pequeño corazón 
que solo esta lleno de amor hacia a ti, sigo sin entender como pasaron
las cosas tan rápido pero me alegro de todo lo que ha sucedido y 
anhelo con todo mi corazón que sea el incio de muchos más
meses juntos♡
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
