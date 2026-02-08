// Pure math helper from PDF Step 4 [cite: 330]
function isPaintAllowed(mouseY, baseH, brushSize) {
  // Logic: mouseY must be greater than baseH + radius
  return mouseY >= (baseH + brushSize / 2);
}

// Helper to toggle Test Mode [cite: 137-144, 778-782]
const TEST_MODE = false; 

// 1. CONFIGURATION
const CONFIG = {
  bgColor: 'rgb(223,205,205)',
  uiHeight: 115,
  uiColor: 'rgb(223,205,205)',
  buttonSizes: [5, 10, 20, 30, 40]
};

// Global variables for our Objects
let myBrush;
let myToolbar;

// --- CLASS 1: THE BRUSH (Handles State & Painting) ---
class Brush {
  constructor() {
    this.color = 'Black';
    this.size = 5;
    this.shape = 'circle';
  }

  // Method to update properties from the UI
  update(color, shape) {
    this.color = color;
    this.shape = shape;
  }

  // Method to paint on the canvas
  paint() {
    fill(this.color);
    noStroke();

    if (this.shape === 'circle') {
      circle(mouseX, mouseY, this.size);
    } 
    else if (this.shape === 'square') {
      rectMode(CENTER);
      rect(mouseX, mouseY, this.size, this.size);
      rectMode(CORNER);
    }
  }
}

// --- CLASS 2: THE TOOLBAR (Handles UI & Inputs) ---
class Toolbar {
  constructor(brushInstance) {
    this.brush = brushInstance; // Toolbar controls the Brush
    this.colorDropdown = null;
    this.shapeDropdown = null;
  }

  setup() {
    if (TEST_MODE) {
    noCanvas();
    runTests();     // Calls the function in test.js
    testSummary();  // Shows results in console
    noLoop();
    return;
  }
    this.createColorDropdown();
    this.createShapeDropdown();
    this.createSizeButtons();
    this.createActionButtons();
  }

  draw() {
  
    // 1. Update the brush based on current dropdown values
    this.brush.update(this.colorDropdown.value(), this.shapeDropdown.value());

    // 2. Draw the protected background area
    fill(CONFIG.uiColor);
    noStroke();
    rect(0, 0, width, CONFIG.uiHeight);

    // 3. Draw the Size Preview Icons
    this.drawPreviews();
  }

  drawPreviews() {
    fill(this.brush.color);
    let xPositions = [25, 60, 100, 140, 190];

    for (let i = 0; i < CONFIG.buttonSizes.length; i++) {
      let size = CONFIG.buttonSizes[i];
      let x = xPositions[i];
      let y = 60; 

      if (this.brush.shape === 'circle') {
        circle(x, y, size);
      } else {
        rectMode(CENTER);
        rect(x, y, size, size);
        rectMode(CORNER);
      }
    }
  }

  // --- Internal Helper Methods for Creating Buttons ---

  createColorDropdown() {
    this.colorDropdown = createSelect();
    this.colorDropdown.position(20, 10);
    let colors = ['Black', 'Red', 'Green', 'Blue', 'Yellow', 'Purple', 'Gray', 'White'];
    for (let c of colors) {
      this.colorDropdown.option(c);
    }
    this.colorDropdown.option('Eraser', CONFIG.bgColor);
  }

  createShapeDropdown() {
    this.shapeDropdown = createSelect();
    this.shapeDropdown.position(90, 10);
    this.shapeDropdown.option('Circle', 'circle');
    this.shapeDropdown.option('Square', 'square');
  }

  createSizeButtons() {
    let startX = 10;
    for (let sizeVal of CONFIG.buttonSizes) {
      let btn = createButton('Size');
      btn.position(startX, 85);
      startX += 40;
      
      // When clicked, update the BRUSH size
      btn.mousePressed(() => {
        this.brush.size = sizeVal;
      });
    }
  }

  createActionButtons() {
    let clearBtn = createButton('Clear');
    clearBtn.position(247, 10);
    clearBtn.mousePressed(() => background(CONFIG.bgColor));

    let eraseBtn = createButton('Erase Tool');
    eraseBtn.position(162, 10);
    eraseBtn.mousePressed(() => {
      this.colorDropdown.selected(CONFIG.bgColor);
    });
  }
}

// --- MAIN SKETCH ---

function setup() {
  createCanvas(700, 600);
  background(CONFIG.bgColor);
  
  // Initialize our Objects
  myBrush = new Brush();
  myToolbar = new Toolbar(myBrush); 
  myToolbar.setup();
}

function draw() {
  // 1. Draw the UI
  myToolbar.draw();
  // Use the helper function here so the rule is identical in tests and app [cite: 808-809]
  if (mouseIsPressed && isPaintAllowed(mouseY, CONFIG.uiHeight, myBrush.size)) {
  myBrush.paint();
  }
  // 2. Paint (Only if clicking below the UI)
  if (mouseIsPressed && mouseY > CONFIG.uiHeight) {
    myBrush.paint();
  }
}
