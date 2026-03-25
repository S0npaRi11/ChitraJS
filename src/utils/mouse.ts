// write a class that tracks all the mouse events and keeps track of the current mouse position and returns the current mouse position and whether the mouse is currently pressed
export class Mouse {
    private mousePosition: { x: number; y: number }
    private isMousePressed: boolean
    private justPressed: boolean
    private canvas: HTMLCanvasElement

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas
        this.mousePosition = { x: 0, y: 0 }
        this.isMousePressed = false
        this.justPressed = false
        window.addEventListener('mousemove', (event) => {
            const rect = this.canvas.getBoundingClientRect()
            this.mousePosition = { x: event.clientX - rect.left, y: event.clientY - rect.top }
        })
        window.addEventListener('mousedown', () => {
            this.isMousePressed = true
            this.justPressed = true
        })
        window.addEventListener('mouseup', () => {
            this.isMousePressed = false
        })
    }

    getMousePosition(): { x: number; y: number } {
        return this.mousePosition
    }

    getIsMousePressed(): boolean {
        return this.isMousePressed
    }

    getJustPressed(): boolean {
        const result = this.justPressed
        this.justPressed = false
        return result
    }

    clearMouseState(): void {
        this.mousePosition = { x: 0, y: 0 }
        this.isMousePressed = false
        this.justPressed = false
    }
}