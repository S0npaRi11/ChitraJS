import { Scene } from '../game/scene.ts'
import { isPointCollidingWithRectangle } from '../physics/collision-detection.ts'
import { Mouse } from '../utils/mouse.ts'
import { Keyboard, Keys } from '../utils/keyboard.ts'
import { hub } from '../event-hub/event-hub.ts'
import { AppEventType } from '../event-hub/event-hub.types.ts'

export class ExampleScene extends Scene {

    private accumulatedTime: number
    private rectX: number
    private rectY: number
    private mouse: Mouse = new Mouse(this.ctx.canvas)
    private keyboard: Keyboard = new Keyboard()
    private positionChanging: boolean = true

    private rectColor: string = this.getRandomColor()

    private getRandomColor(): string {
        const letters = '0123456789ABCDEF'
        let color = '#'
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)]
        }   
        return color
    }

    constructor(ctx: CanvasRenderingContext2D) {
        super(ctx)
        this.accumulatedTime = 0
        this.rectX = 0
        this.rectY = 0
    }


    init(): void {
    }

    update(deltaTime: number): void {
        this.accumulatedTime += Math.round(deltaTime)

        if(this.mouse.getJustPressed()) {
            const mousePos = this.mouse.getMousePosition()
            if(isPointCollidingWithRectangle(mousePos, { x: this.rectX, y: this.rectY, width: 100, height: 100 })) {
                this.rectColor = this.getRandomColor()
            }
        }

        if (this.keyboard.isKeyJustPressed(Keys.Space)) {
            this.positionChanging = !this.positionChanging
        }

        if(this.keyboard.isKeyJustPressed(Keys.Enter)) {
            hub.emit(AppEventType.CHANGE_SCENE, { sceneName: 'example2' })
        }

        if (this.accumulatedTime >= 1000 && this.positionChanging) {
            this.accumulatedTime = 0
            this.rectX = Math.random() * (this.ctx.canvas.width - 100)
            this.rectY = Math.random() * (this.ctx.canvas.height - 100)
        }
    }

    draw(): void {
        this.ctx.fillStyle = this.rectColor
        this.ctx.fillRect(this.rectX, this.rectY, 100, 100)
    }

}