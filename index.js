const body = document.querySelector("body");

const buttonGrid = document.createElement("button");
buttonGrid.textContent = "Grid Size";
buttonGrid.style.color = "Black";
buttonGrid.style.fontSize = "20px";
body.appendChild(buttonGrid);

function createDivs(gridSize) {
  let boxSize = 960 / gridSize;
  let numOfDivs = gridSize * gridSize;

  for (let i = 1; i <= numOfDivs; i++) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("items", i);
    newDiv.style.height = `${boxSize}px`;
    newDiv.style.width = `${boxSize}px`;
    gridDiv.appendChild(newDiv);
  }
}

function createRandomRgb(opacity) {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

const gridDiv = document.createElement("div");
gridDiv.classList.add("grid-container");
body.appendChild(gridDiv);

createDivs(16);

gridDiv.addEventListener("mouseover", (event) => {
  const eachSquare = event.target;

  //eachSquare.dataset.opacity = stores that square's opacity.

  if (!eachSquare.classList.contains("items")) return;

  let opacity = Number(eachSquare.dataset.opacity || 0);
  //give range
  opacity = Math.min(opacity + 0.1, 1);
  eachSquare.dataset.opacity = opacity;
  console.log(eachSquare.dataset.opacity);
  eachSquare.style.backgroundColor = createRandomRgb(opacity);
});

buttonGrid.addEventListener("click", () => {
  let resp = Number(prompt("Change the grid size to: ", "eg: 64"));
  console.log(resp);

  if (resp === 0) {
    alert("size can't be 0");
  } else if (resp > 0 && resp <= 100) {
    console.log(resp);
    //function for grid generation
    createGrid(resp);
  } else if (resp > 100) {
    alert("Max is 100");
  } else {
    alert("Invalid response");
  }
});

function createGrid(size) {
  const div = document.querySelectorAll(".items");
  for (let j = 0; j < div.length; j++) {
    div[j].remove();
  }

  createDivs(size);
}
