// create a game object that can be controlled by the keyboard and can move around the canvas, it should extend the base game object class and implement the update and render methods
import { GameObject } from "../game/game-object";
import { Keyboard, Keys } from "../utils/keyboard";

export class MovableRect extends GameObject {
    public color: string
    private keyboard: Keyboard = new Keyboard()

    constructor(x: number, y: number, width: number, height: number, color: string) {
        super(x, y, width, height)
        this.color = color
    }

    update(deltaTime: number): void {
        if(this.keyboard.isKeyPressed(Keys.ArrowLeft)) {
            this.x -= 10
        }

        if(this.keyboard.isKeyPressed(Keys.ArrowRight)) {
            this.x += 10
        }

        if(this.keyboard.isKeyPressed(Keys.ArrowUp)) {
            this.y -= 10
        }

        if(this.keyboard.isKeyPressed(Keys.ArrowDown)) {
            this.y += 10
        }

    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color
        ctx.fillRect(this.x, this.y, this.width, this.height)
    }

}