// import scene manager and example scene
import { SceneManager } from './scene-manager.ts'
import { ExampleScene } from '../scenes/example.scene.ts'
import { Example2Scene } from '../scenes/example2.scene.ts'
import { hub } from '../event-hub/event-hub.ts'
import { AppEventType } from '../event-hub/event-hub.types.ts'

export class Game {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private sceneManager: SceneManager
  private previousTime: number

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas
        this.ctx = canvas.getContext('2d') as CanvasRenderingContext2D
        this.sceneManager = new SceneManager()
       
        this.sceneManager.addScene('example', new ExampleScene(this.ctx))
        this.sceneManager.addScene('example2', new Example2Scene(this.ctx))
       
        hub.emit(AppEventType.CHANGE_SCENE, {sceneName: 'example'})
        this.previousTime = 0
        this.start()
    }

    start() {
        requestAnimationFrame((time) => this.update(time))
    }

    update(time: number) {
        const deltaTime = time - this.previousTime
        this.previousTime = time
       
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
       
        this.sceneManager.getCurrentScene()?.draw()
        this.sceneManager.getCurrentScene()?.update(deltaTime)

        requestAnimationFrame((time) => this.update(time))
    }

}