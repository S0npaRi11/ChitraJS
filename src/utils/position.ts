// write a class that calculates the dynamic position anchors on the canvas based on the canvas size. This will allow us to position elements on the canvas relative to the center, edges, and corners of the canvas. The class should have methods for getting the position of the center, top, bottom, left, right, and corners of the canvas.
export class Position {
  private canvasWidth: number
  private canvasHeight: number
  
    constructor(canvasWidth: number, canvasHeight: number) {
        this.canvasWidth = canvasWidth
        this.canvasHeight = canvasHeight
    }

    getCenter() {
        return {
            x: this.canvasWidth / 2,
            y: this.canvasHeight / 2
        }
    }

    getTop() {
        return {
            x: this.canvasWidth / 2,
            y: 0
        }
    }

    getBottom() {
        return {
            x: this.canvasWidth / 2,
            y: this.canvasHeight
        }
    }

    getLeft() {
        return {
            x: 0,
            y: this.canvasHeight / 2
        }
    }

    getRight() {
        return {
            x: this.canvasWidth,
            y: this.canvasHeight / 2
        }
    }

    getTopLeft() {
        return {
            x: 0,
            y: 0
        }
    }

    getTopRight() {
        return {
            x: this.canvasWidth,
            y: 0
        }
    }

    getBottomLeft() {
        return {
            x: 0,
            y: this.canvasHeight
        }
    }

    getBottomRight() {
        return {
            x: this.canvasWidth,
            y: this.canvasHeight
        }
    }
}