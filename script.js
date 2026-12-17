window.addEventListener("DOMContentLoaded", function(event) {
    btn = this.document.querySelector("button")
    mobileList = this.document.querySelector("#mobile-list")

    isOpen = false
    btn.addEventListener("click", () => {
        if(isOpen) {
            mobileList.style.display = "none"
        } else {
            mobileList.style.display = "flex"
        }
        isOpen = !isOpen
    })


    const LEFT = 4
    const RIGHT = 6
    const TOP = 2
    const BOTTOM = 8


    document = this.document
    scene = document.querySelector("#game")
    sizeX = 10
    sizeY = 10
    snake = [{x: 3, y: 0}, {x: 2, y: 0}, {x: 1, y: 0}]
    sceneGreed = []
    intervalTime = 300
    side = RIGHT
    let apple 
    isEatApple = false

    function generateScene() {
        for(let i = 0; i < sizeX; i++) {
            sceneGreed.push([])
            for(let j = 0; j < sizeY; j++) {
               div = document.createElement("div")
               div.className = "block"
               scene.append(div)
               sceneGreed[i].push(div)
            }
        }
    }

    function viewSnake() {
        for (const snakeElement of snake) {
            sceneGreed[snakeElement.y][snakeElement.x].className = "snake block"
        }
    }

    function startGame() {
        timer = setInterval(function() {
            resetSnake()
            viewSnake() 
            collision()

            snakeStep()

            console.log(snake)
        }, intervalTime) 
    }

    function addBody(i) {
        snake.push({x: snake[i].x, y: snake[i].y})
    }

    function snakeStep() {
       
        for(let i = snake.length - 1; i > 0; i--) {
            // snake[i] = snake[i - 1] была проблема тут
            snake[i] = {x: snake[i - 1].x, y: snake[i - 1].y}
        }


        {
            head = snake[0]
            if (side == RIGHT) {
                head.x = head.x + 1
            } else if (side == LEFT) {
                head.x = head.x - 1
            } else if (side == TOP) {
                head.y = head.y - 1
            } else if (side == BOTTOM) {
                head.y = head.y + 1
            }
        

            snake[0] = head
        }
    }

    function collision() {
        for(let i = 0; i < snake.length; i++) {
            if(snake[i].x == apple.x && snake[i].y == apple.y) {
                generateApple()
                addBody(snake.length - 1)

                isEatApple = true
            }
        }
    }


    function resetSnake() {
       snakes = document.querySelectorAll(".snake")
        for (const snakeElement of snakes) {
            snakeElement.className = "block"
        }
    }

    function keyboardSetup() {
        document.addEventListener("keydown", function(event) {
            if(event.code == "ArrowRight") {
                side = RIGHT
            } else if (event.code == "ArrowLeft") {
                side = LEFT
            } else if (event.code == "ArrowDown") {
                side = BOTTOM
            } else if (event.code == "ArrowUp") {
                side = TOP
            }
        });
    }

    function getRandomInt(max) {
    return Math.floor(Math.random() * max);
    }

    function generateApple() {
        x = getRandomInt(sizeX)
        y = getRandomInt(sizeY)

        apple = {x: x, y: y}
        sceneGreed[y][x].className = "block apple"
    }





    generateScene()
    viewSnake()
    startGame()
    keyboardSetup()
    generateApple()
})