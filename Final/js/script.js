const screenArea = document.querySelector(".screen");
const shapeTypes = ["square", "triangle", "circle", "diamond", "star", "hexagon", "heart", "pentagon"];
let restTimer;

function rest() {
  screenArea.classList.remove("awake");
  screenArea.classList.remove("lively");
}

function wakeUp() {
  screenArea.classList.add("awake");
  clearTimeout(restTimer);
  restTimer = setTimeout(rest, 700);
}

function makeShape(zone, type) {
  const shape = document.createElement("div");
  shape.classList.add("shape");
  shape.classList.add(type);
  zone.appendChild(shape);
  return shape;
}

function addShapeNearCursor(event) {
  const field = document.querySelector(".shapes");
  const randomIndex = Math.floor(Math.random() * shapeTypes.length);
  const shape = makeShape(field, shapeTypes[randomIndex]);

  const bounds = field.getBoundingClientRect();
  const x = event.clientX - bounds.left;
  const y = event.clientY - bounds.top;

  shape.style.left = (x + Math.random() * 60 - 30) + "px";
  shape.style.top = (y + Math.random() * 60 - 30) + "px";

  shape.style.animationDuration = (2 + Math.random() * 4) + "s";

  setTimeout(function() {
    shape.remove();
  }, 2000);
}

function setUpZone(selector, type) {
  const zone = document.querySelector(selector);
  makeShape(zone, type);

  zone.addEventListener("mouseenter", function() {
    zone.classList.add("scatter");
  });

  zone.addEventListener("mouseleave", function() {
    zone.classList.remove("scatter");
  });
}

setUpZone("#zone1", "square");
setUpZone("#zone2", "triangle");
setUpZone("#zone3", "circle");
setUpZone("#zone4", "square");
setUpZone("#zone5", "star");
setUpZone("#zone6", "circle");
setUpZone("#zone7", "triangle");
setUpZone("#zone8", "heart");
setUpZone("#zone9", "circle");
setUpZone("#zone10", "hexagon");
setUpZone("#zone11", "triangle");
setUpZone("#zone12", "pentagon");
setUpZone("#zone13", "circle");
setUpZone("#zone14", "triangle");
setUpZone("#zone15", "circle");
setUpZone("#zone16", "diamond");
setUpZone("#zone17", "circle");
setUpZone("#zone18", "hexagon");
setUpZone("#zone19", "square");
setUpZone("#zone20", "star");

screenArea.addEventListener("mousemove", wakeUp);

screenArea.addEventListener("click", function(event) {
  wakeUp();
  screenArea.classList.add("lively");

  for (let i = 0; i < 5; i++) {
    addShapeNearCursor(event);
  }
});

let readyForShape = true;

screenArea.addEventListener("mousemove", function(event) {
  wakeUp();

  if (readyForShape) {
    addShapeNearCursor(event);
    readyForShape = false;

    setTimeout(function() {
      readyForShape = true;
    }, 120);
  }
});
