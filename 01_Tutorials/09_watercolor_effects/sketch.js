const COLOR_VARIATION_TINT = 'tint';
const COLOR_VARIATION_SHADE = 'shade';

let logo;
let colors;

let params = {
  startColor: "#EFABB4",
  backgroundColor: "#f0f0f0",
  strokeStyleEnabled: true,
  strokeStyleColor: "#A9A9A9",
  strokeStyleWeight: 2,
  colorVariation: COLOR_VARIATION_TINT,
  colorFillStrategy: Grid.COLOR_FILL_RANDOM,
  colorFillStyle: Grid.COLOR_FILL_STYLE_WATERCOLOR,
  hatchStyleEnabled: true,
  hatchStyleColor: "#666565",
  hatchStyleWeight: 1,
  hatchStyleDistance: 3,
  hatchStyleDistanceMin: 1,
  hatchStyleAngle: 3,
  rows:10,
  rowsMin: 1,
  rowsMax: 30,
  cols: 10,
  colsMin: 1,
  colsMax: 30,
  xPadding: 10,
  xPaddingMin: 0,
  xPaddingMax: 100,
  yPadding: 10,
  yPaddingMin: 0,
  yPaddingMax: 100,
  xMargin: 50,
  xMarginMin: 0,
  xMarginMax: 200,
  yMargin: 50,
  yMarginMin: 0,
  yMarginMax: 200,
  xMaxSizeFactor: 3,
  xMaxSizeFactorMin: 1,
  xMaxSizeFactorMax: 10,
  yMaxSizeFactor: 3,
  yMaxSizeFactorMin: 1,
  yMaxSizeFactorMax: 10,
}
let parametersChanged = true;

function setupTweakpane() {
  const pane = new Tweakpane.Pane({
    title: "Settings",
  });

  pane.registerPlugin(TweakpaneEssentialsPlugin);

  pane.addInput(params, "startColor", {
    view: "color",
  });
  
  pane.addInput(params, "backgroundColor", {
    view: "color",
  });
  
  pane.addBlade({ view: "separator" });

  pane.addInput(params, "strokeStyleEnabled");
  pane.addInput(params, "strokeStyleColor", {
    view: "color",
  });
  pane.addInput(params, "strokeStyleWeight", {
    min: 1,
    max: 10,
    step: 1,
  });

  pane.addBlade({ view: "separator" });
  
  // Ensure single selection for colorVariation
  pane.addInput(params, "colorVariation", {
    options: {
      Tint: COLOR_VARIATION_TINT,
      Shade: COLOR_VARIATION_SHADE,
    },
  });

  // Ensure single selection for colorFillStrategy
  pane.addInput(params, "colorFillStrategy", {
    options: {
      Random: Grid.COLOR_FILL_RANDOM,
      Row: Grid.COLOR_FILL_ROW,
      Column: Grid.COLOR_FILL_COLUMN,
    },
  });

  // Ensure single selection for colorFillStyle
  pane.addInput(params, "colorFillStyle", {
    options: {
      Watercolor: Grid.COLOR_FILL_STYLE_WATERCOLOR,
      Default: Grid.COLOR_FILL_STYLE_DEFAULT,
    },
  });
  
  pane.addBlade({ view: "separator" });

  pane.addInput(params, "hatchStyleEnabled");
  pane.addInput(params, "hatchStyleColor", {
    view: "color",
  });
  pane.addInput(params, "hatchStyleWeight", {
    min: 1,
    max: 10,
    step: 1,
  });
  pane.addInput(params, "hatchStyleDistance", {
    min: params.hatchStyleDistanceMin,
    max: 10,
    step: 1,
  });
  pane.addInput(params, "hatchStyleAngle", {
    min: 0,
    max: 180,
    step: 1,
  });

  pane.addBlade({ view: "separator" });
  pane.addInput(params, "rows", { min: params.rowsMin, max: params.rowsMax, step: 1 });
  pane.addInput(params, "cols", { min: params.colsMin, max: params.colsMax, step: 1 });

  pane.addBlade({ view: "separator" });
  pane.addInput(params, "xPadding", { min: params.xPaddingMin, max: params.xPaddingMax, step: 1 });
  pane.addInput(params, "yPadding", { min: params.yPaddingMin, max: params.yPaddingMax, step: 1 });

  pane.addBlade({ view: "separator" });
  pane.addInput(params, "xMargin", { min: params.xMarginMin, max: params.xMarginMax, step: 1 });
  pane.addInput(params, "yMargin", { min: params.yMarginMin, max: params.yMarginMax, step: 1 });

  pane.addBlade({ view: "separator" });
  pane.addInput(params, "xMaxSizeFactor", { min: params.xMaxSizeFactorMin, max: params.xMaxSizeFactorMax, step: 1 });
  pane.addInput(params, "yMaxSizeFactor", { min: params.yMaxSizeFactorMin, max: params.yMaxSizeFactorMax, step: 1 });

  pane.on("change", () => {
    parametersChanged = true;
  });
}

// function preload() {
//   logo = loadImage('logo-horizontal.png');
// }

function setup() {
  createCanvas(600, 600, WEBGL); // Instagram reel is 1080x1920  
  // noLoop();
  pixelDensity(3);
  
  setupTweakpane();
}

function draw() {
  if (!parametersChanged) {
    return;
  }

  parametersChanged = false;
  
  background(params.backgroundColor);
  apply2DTransformations();    
  brush.pick("2H");
  
  let colorGen = new ColorGenerator(params.startColor);
  if (params.colorVariation == COLOR_VARIATION_TINT) {
    colors = colorGen.getTints(params.cols);    
  }else if (params.colorVariation == COLOR_VARIATION_SHADE) {
    colors = colorGen.getShades(params.cols);    
  }
  
  colors2 = ["#dd614a","#f48668","#f4a698","#c5c392","#73a580"];
  colors3 = ["#c3dfe0","#bcd979","#9dad6f","#7d6d61","#5e574d"];
  colors4 = ["#223127","#9c0d38","#ce5374","#dbbbf5","#ddf0ff"];
  colors5 = ["#dab6c4","#7b886f","#b4dc7f","#feffa5","#ffa0ac"];
  
  grid = new Grid(width, height, params.rows, params.cols);
  grid.setColors(colors);
  grid.setItemSpacing(params.xPadding, params.yPadding);
  grid.setGridMargin(params.xMargin, params.yMargin);
  grid.setItemMaxSizeFactor(params.xMaxSizeFactor, params.yMaxSizeFactor);
  grid.setColorFillStrategy(params.colorFillStrategy);
  grid.setColorFillStyle(params.colorFillStyle);
  grid.setHatchStyle(params.hatchStyleEnabled, params.hatchStyleColor, params.hatchStyleWeight, params.hatchStyleDistance, params.hatchStyleAngle);
  grid.setStrokeStyle(params.strokeStyleEnabled, params.strokeStyleColor, params.strokeStyleWeight);
  
  grid.draw();
  
  // draw the logo
  sizeDivision = 18;
  // image(logo, (width / 2) - logo.width / (sizeDivision * 2), height - 50, logo.width / sizeDivision, logo.height / sizeDivision);
}

function apply2DTransformations() {
  translate(-width / 2, -height / 2);
}