class Grid {
    colors = [0];
    xPadding = 20;
    yPadding = 20;
    xMargin = 20;
    yMargin = 20;
    itemMaxWidthFactor = 1;
    itemMaxHeightFactor = 1;
    colorFillStrategy = Grid.COLOR_FILL_RANDOM;
    colorFillStyle = Grid.COLOR_FILL_STYLE_DEFAULT;
    hatchStyle = {enabled: true, color: 'darkgrey', weight: 2, distance: 3, angle: 3};
    strokeStyle = {enabled: true, color: 'darkgrey', weight: 2};
    
    #occupied;
    
    static COLOR_FILL_RANDOM = 'fill_random';
    static COLOR_FILL_ROW = 'fill_row';
    static COLOR_FILL_COLUMN = 'fill_column';
    
    static COLOR_FILL_STYLE_DEFAULT = 'style_default';
    static COLOR_FILL_STYLE_WATERCOLOR = 'style_watercolor';
    
    constructor(width, height, rows, cols) {
      this.width = width;
      this.height = height;
      this.rows = rows;
      this.cols = cols;
      
      this.#occupied = Array(rows).fill().map(() => Array(cols).fill(false)); 
    }
    
    setColors(colors) {
      this.colors = colors;
    }
    
    setItemSpacing(xPadding, yPadding) {
      this.xPadding = xPadding;
      this.yPadding = yPadding;
    }
    
    setGridMargin(xMargin, yMargin) {
      this.xMargin = xMargin;
      this.yMargin = yMargin;
    }
    
    setItemMaxSizeFactor(maxWidthFactor, maxHeightFactor) {
      this.itemMaxWidthFactor = maxWidthFactor;
      this.itemMaxHeightFactor = maxHeightFactor;
    }
    
    setColorFillStrategy(colorFillStrategy) {
      this.colorFillStrategy = colorFillStrategy;
    }
    
    setColorFillStyle(colorFillStyle) {
      this.colorFillStyle = colorFillStyle;
    }
    
    setStrokeStyle(enabled, color, weight) {
      this.strokeStyle.enabled = enabled;
      this.strokeStyle.color = color;
      this.strokeStyle.weight = weight;
    }
    
    setHatchStyle(enabled, color, weight, distance, angle) {
      this.hatchStyle.enabled = enabled;
      this.hatchStyle.color = color;
      this.hatchStyle.weight = weight;
      this.hatchStyle.distance = distance;
      this.hatchStyle.angle = angle;
    }
    
    calculateGridSize() {
      this.gridWidth = this.width - (2 * this.xMargin);
      this.gridHeight = this.height - (2 * this.yMargin);
    }
    
    calculateItemSize() {
      this.widthPerItem = (this.gridWidth - (this.xPadding * (this.cols - 1))) / this.cols;
      this.heightPerItem = (this.gridHeight - (this.yPadding * (this.rows - 1))) / this.rows;
    }
    
    getColorFill(i, j) {
      let fillColor;
      if (this.colorFillStrategy === Grid.COLOR_FILL_ROW) {
        if (j < this.colors.length) {
          fillColor = this.colors[j];
        } else {
          fillColor = this.colors[0];
        }
      }else if (this.colorFillStrategy === Grid.COLOR_FILL_COLUMN) {
        if (i < this.colors.length) {
          fillColor = this.colors[i];
        } else {
          fillColor = this.colors[0];
        }
      }else if (this.colorFillStrategy === Grid.COLOR_FILL_RANDOM) {
        fillColor = this.colors[int(random(0, this.colors.length))];
      }
      
      return fillColor;
    }
    
    getSizeFactor(i, j) {
      // Determine the maximum possible size for this cell
      let maxPossibleWidthFactor = 1;
      let maxPossibleHeightFactor = 1;
      
      while (j + maxPossibleWidthFactor < this.cols && !this.#occupied[i][j + maxPossibleWidthFactor] && maxPossibleWidthFactor < this.itemMaxWidthFactor) {
        maxPossibleWidthFactor++;
      }
      
      while (i + maxPossibleHeightFactor < this.rows && !this.#occupied[i + maxPossibleHeightFactor][j] && maxPossibleHeightFactor < this.itemMaxHeightFactor) {
        maxPossibleHeightFactor++;
      }
      
      return [floor(random(1, maxPossibleWidthFactor + 1)), floor(random(1, maxPossibleHeightFactor + 1))];
    }
    
    setupFillAndStroke(fillColor) {
      if(this.colorFillStyle === Grid.COLOR_FILL_STYLE_WATERCOLOR) {
        brush.fill(fillColor, 75);
        brush.bleed(0.03, "out");
        brush.fillTexture(0.6, 0.4);
        
        if (this.strokeStyle.enabled === true) {
          brush.strokeWeight(this.strokeStyle.weight);
          brush.stroke(this.strokeStyle.color);  
        }else {
          brush.noStroke();
        }
          
      }else {
        fill(fillColor);
        
        if (this.strokeStyle.enabled === true) {
          strokeWeight(this.strokeStyle.weight);
          stroke(this.strokeStyle.color);  
        }else {
          noStroke();
        }
      }
    }
    
    markOccupied(i, j, widthFactor, heightFactor) {
      // Mark the occupied cells
      for (let di = 0; di < heightFactor; di++) {
        for (let dj = 0; dj < widthFactor; dj++) {
          this.#occupied[i + di][j + dj] = true;
        }
      }  
    }
    
    drawItem(widthFactor, heightFactor) {
      if(this.colorFillStyle === Grid.COLOR_FILL_STYLE_WATERCOLOR) {
        // Set hatching with specific distance, angle, and options
        if (this.hatchStyle.enabled === true) {
          brush.hatch(this.hatchStyle.distance, this.hatchStyle.angle, {rand: 0.1, continuous: false, gradient: 0.1});  
          brush.setHatch('hatch_brush', this.hatchStyle.color, this.hatchStyle.weight);
        }else {
          brush.noHatch();
        }
         
        brush.rect(0, 0, this.widthPerItem * widthFactor + ((widthFactor - 1) * this.xPadding), this.heightPerItem * heightFactor + ((heightFactor - 1) * this.yPadding));
      }else {
        rect(0, 0, this.widthPerItem * widthFactor + ((widthFactor - 1) * this.xPadding), this.heightPerItem * heightFactor + ((heightFactor - 1) * this.yPadding));
      }
    }
    
    draw() {
      this.calculateGridSize();
      this.calculateItemSize();
      
      push();
      translate(this.xMargin, this.yMargin);
      
      for (let i = 0; i < this.rows; i++) {
        for (let j = 0; j < this.cols; j++) {
          if (this.#occupied[i][j]) continue;  
          
          push();
          translate(j * (this.widthPerItem + this.xPadding), i * (this.heightPerItem + this.yPadding));
          
          let fillColor = this.getColorFill(i, j);
          this.setupFillAndStroke(fillColor);
          
          let [widthFactor, heightFactor] = this.getSizeFactor(i, j); 
          
          this.markOccupied(i, j, widthFactor, heightFactor);
          this.drawItem(widthFactor, heightFactor);
          
          pop();
        }
      }
      
      pop();
    }
    
  }