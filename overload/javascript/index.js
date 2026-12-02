let canvas = document.querySelector("canvas");

canvas.width = 400;
canvas.height = 400;

const playerSize = 50;
const playerSpeed = 5;

let player = {
    size: playerSize,
    xPos: (canvas.width - playerSize) / 2,
    yPos: (canvas.height - playerSize) / 2,
    xVel: 0,
    yVel: 0,
    color: "#4DA167"
}

let enemyList = [];

let context = canvas.getContext("2d");

function update(){
    // Clear Screen
    context.clearRect(0, 0, canvas.width, canvas.height)

    // Handle Movement
    // Player
    player.xPos = Math.min(Math.max(player.xPos + player.xVel, 0), canvas.width - player.size);
    player.yPos = Math.min(Math.max(player.yPos + player.yVel, 0), canvas.height - player.size);

    // Enemies
    enemyList.forEach(enemy => {
        // X movement
        if (enemy.xPos > 0 && enemy.xPos + enemy.xVel <= 0 || enemy.xPos < canvas.width - enemy.size && enemy.xPos + enemy.xVel >= canvas.width - enemy.size) {
            enemy.xPos = (enemy.xVel / Math.abs(enemy.xVel)) * enemy.xVel + enemy.xPos;
            enemy.xVel *= -1;
        } else {
            enemy.xPos += enemy.xVel;
        }

        // Y movement
        if (enemy.yPos > 0 && enemy.yPos + enemy.yVel <= 0 || enemy.yPos < canvas.height - enemy.size && enemy.yPos + enemy.yVel >= canvas.height - enemy.size) {
            enemy.yPos = (enemy.yVel / Math.abs(enemy.yVel)) * enemy.yVel + enemy.yPos;
            enemy.yVel *= -1;
        } else {
            enemy.yPos += enemy.yVel;
        }
    });

    // Draw Elements
    // Enemies
    enemyList.forEach(enemy => {
        context.fillStyle = enemy.color;
        context.fillRect(enemy.xPos, enemy.yPos, enemy.size, enemy.size);
    });

    // Player
    context.fillStyle = player.color;
    context.fillRect(player.xPos, player.yPos, player.size, player.size);
}

window.addEventListener("keydown", e => {
    if (!e.repeat) {
        console.log(e.code);
        if (e.code == "KeyW") {
            player.yVel -= playerSpeed;
        } else if (e.code == "KeyS") {
            player.yVel += playerSpeed;
        } else if (e.code == "KeyA") {
            player.xVel -= playerSpeed;
        } else if (e.code == "KeyD") {
            player.xVel += playerSpeed;
        }
    }
});

window.addEventListener("keyup", e => {
    if (e.code == "KeyW") {
        player.yVel += playerSpeed;
    } else if (e.code == "KeyS") {
        player.yVel -= playerSpeed;
    }else if (e.code == "KeyA") {
        player.xVel += playerSpeed;
    } else if (e.code == "KeyD") {
        player.xVel -= playerSpeed;
    }
});

function spawnEnemy() {
    let randomEnemy = enemyTemplateList[Math.floor(Math.random() * enemyTemplateList.length)]
    let coinFlip1 = coinFlip();
    let coinFlip2 = coinFlip();
    let enemyX = 0;
    let enemyY = 0;
    let enemyXVel = 0;
    let enemyYVel = 0;
    if (coinFlip1 == 0) {
        enemyX = Math.random() * canvas.width - randomEnemy.size;
        if (coinFlip2 == 0) {
            enemyY = 0 - randomEnemy.size;
        } else if (coinFlip2 == 1) {
            enemyY = canvas.height;
        }
    } else if (coinFlip1 == 1) {
        enemyY = Math.random() * canvas.height - randomEnemy.size;
        if (coinFlip2 == 0) {
            enemyX = 0 - randomEnemy.size;
        } else if (coinFlip2 == 1) {
            enemyX = canvas.height;
        }
    }
    if (randomEnemy.type == "basic") {
        // This sets the starting velocity and direction of the basic enemies.

        if (coinFlip1 == 0) {
            if (coinFlip2 == 0) {
                enemyYVel = randomEnemy.speed;
            } else if (coinFlip2 == 1) {
                enemyYVel = -randomEnemy.speed;
            }
        } else if (coinFlip1 == 1) {
            if (coinFlip2 == 0) {
                enemyXVel = randomEnemy.speed;
            } else if (coinFlip2 == 1) {
                enemyXVel = -randomEnemy.speed;
            }
        }
    }
    let newEnemy = {...randomEnemy};
    newEnemy.xPos = enemyX;
    newEnemy.yPos = enemyY;
    newEnemy.xVel = enemyXVel;
    newEnemy.yVel = enemyYVel;
    enemyList.push(newEnemy);
}

function coinFlip() {
    return Math.floor(Math.random() * 2);
}

const BasicEnemy = {
    type: "basic",
    xPos: 0,
    yPos: 0,
    xVel: 0,
    yVel: 0,
    color: "red",
    size: playerSize / 2,
    speed: playerSpeed / 2
};

const enemyTemplateList = [BasicEnemy];

// Code for the start button
let startButton = document.querySelector("#startButton");
startButton.addEventListener("click", e => {
    setInterval(update, 16);
    setInterval(spawnEnemy, 1000);
    startButton.setAttribute("hidden", true);
});