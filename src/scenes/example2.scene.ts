import { Keyboard, Keys } from './../utils/keyboard';
import { Scene } from "../game/scene"
import { areRectanglesColliding, isRectangleCollidingWithCircle } from '../physics/collision-detection';
import { MovableRect } from '../game-objects/movable-rect.gameObject';

export class Example2Scene extends Scene {
    private rect1 = new MovableRect(50, 50, 100, 100, 'red')

    private rect2 = {
        x: 300,
        y: 200,
        width: 200,
        height: 100,
        color: 'green'
    }

    private keyboard = new Keyboard()


    init(): void {
        // initialize scene
    }

    update(deltaTime: number): void {
        this.rect1.update(deltaTime)

        if(areRectanglesColliding(this.rect1, this.rect2)) {
            this.rect1.color = 'yellow'
        }else{
            this.rect1.color = 'red'
        }
    }

    draw(): void {
        this.rect1.render(this.ctx)

        this.ctx.fillStyle = this.rect2.color
        this.ctx.fillRect(this.rect2.x, this.rect2.y, this.rect2.width, this.rect2.height)
    }

}