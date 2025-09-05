const divContainer = document.querySelector('#container')
const sizeBtn = document.querySelector('#sizeBtn')
const containerWidth = 960
const colors = [
    '#FF0000',
    '#FE9801',
    '#D89CF6',
    '#2C786C',
    '#12CAD6',
    '#CCDA46',
    '#EB4D55',
    '#333366',
    '#50D890',
    '#617BE3'
]

function createCell(size) {
    let cellSize = containerWidth / size
    let cellDiv = document.createElement('div')
    cellDiv.style.width = `${cellSize - 5}px`
    cellDiv.style.height = `${cellSize - 5}px`
    cellDiv.style.backgroundColor = '#8a2be2'

    return cellDiv;
}

function setGrid(size = 16) {
    let totalSize = size * size
    divContainer.textContent = ''
    for (let i = 1; i <= totalSize; i++) {
        divContainer.appendChild(createCell(size))
    }
}

function addHover() {
    const cellDivs = document.querySelectorAll('#container div')
    cellDivs.forEach((div) => {
        div.addEventListener('mouseover', (e) => {
            let index = Math.floor(Math.random() * 11)
            e.target.style.backgroundColor = colors[index]
        })
    })
}

sizeBtn.addEventListener('click', () => {
    let gridSize = prompt('Please Enter the Size of the Grid')
    if (gridSize < 1 || gridSize > 100) {
        alert('Please Enter the size between 1 and 100')
        gridSize = prompt('Please Enter the Size of the Grid')
    } else {
        setGrid(gridSize)
        addHover()
    }
})

setGrid()
addHover()