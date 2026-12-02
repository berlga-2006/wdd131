// 1. Set up canvas/character object
let canvas = document.querySelector("canvas");
canvas.width = 500;
canvas.height = 500;

const gravity = 0.3;

let player = {
    size: 50,
    x: canvas.width / 2,
    y: canvas.height - 100,
    xVelocity: 0,
    yVelocity: 0,
    jumpForce: -10,
    runSpeed: 5,
    image: new Image()
};

let context = canvas.getContext("2d");

// load an image
player.image.src = "images/character.png";
player.image.onload = function() {
    context.drawImage(player.image, player.x, player.y, player.size, player.size);
}

// game loop
requestAnimationFrame(update);

// setinterval also works

function update() {
    requestAnimationFrame(update);
    // clear the screen each time
    context.clearRect(0, 0, canvas.width, canvas.height);

    // Change character position
    player.yVelocity += gravity;
    player.x += player.xVelocity;
    player.y = Math.min(player.yVelocity + player.y, canvas.height - player.size);

    // redraw character
    context.drawImage(player.image, player.x, player.y, player.size, player.size);

    // detect Colisions
}

window.addEventListener("keydown", e => {
    if (e.code == "KeyW") {
        player.yVelocity = player.jumpForce;
    } else if (e.code == "KeyA") {
        player.xVelocity -= player.runSpeed;
    } else if (e.code == "KeyD") {
        player.xVelocity += player.runSpeed;
    }
});

window.addEventListener("keyup", e => {
    if (e.code == "KeyA") {
        player.xVelocity += player.runSpeed;
    } else if (e.code == "KeyD") {
        player.xVelocity -= player.runSpeed;
    }
});
