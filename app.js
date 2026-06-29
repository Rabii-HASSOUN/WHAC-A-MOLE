const squares = document.querySelectorAll('.square')
const mole = document.querySelector('.mole')
const TimeLeft = document.getElementById('timeLeft')
const score = document.getElementById('result')

let molePosition
let scoreCount = 0
let time = 60
let time_over = null

score.textContent = scoreCount
TimeLeft.textContent = time

function randomSquare() {
    squares.forEach(square => {
        square.classList.remove('mole')
    })

    const randomNum = Math.floor(Math.random() * 9)
    squares[randomNum].classList.add('mole')

    molePosition = randomNum + 1
}

squares.forEach(square => {
    square.addEventListener('mousedown', () => {
        if (square.id == molePosition) {
            scoreCount++
            score.textContent = scoreCount
            molePosition = null
        }
    })
})

function moveMole() {

    time_over = setInterval(randomSquare, 500)

}

moveMole()

timeDown = setInterval(() => {
    TimeLeft.textContent = --time
    if (time === 0) {
        alert('GAME OVER')
        clearInterval(timeDown)
        clearInterval(moveMole)
        clearInterval(time_over)
    }
}, 1000)
