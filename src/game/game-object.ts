// write a base class for all game objects that has a position, size, and a method to update and render itself
export abstract class GameObject {
    public x: number
    public y: number
    public width: number
    public height: number
    // public color: string
    constructor(x: number, y: number, width: number, height: number) {
        this.x = x
        this.y = y
        this.width = width
        this.height = height
        // this.color = color
    }   

    abstract update(deltaTime: number): void

    abstract render(ctx: CanvasRenderingContext2D): void
}