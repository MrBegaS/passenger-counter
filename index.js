let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
    countEl.style.animation = 'none'
    setTimeout(() => {
        countEl.style.animation = 'pulse 0.5s'
    }, 10)
}

function save() {
    if (count === 0) return
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault()
        increment()
    } else if (e.code === 'Enter') {
        e.preventDefault()
        save()
    }
})
