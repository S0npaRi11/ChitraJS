// create an abstract scne class that will have 3 methods - init, update and draw
export abstract class Scene {
  protected ctx: CanvasRenderingContext2D
    constructor(ctx: CanvasRenderingContext2D) {
        this.ctx = ctx
    }

    abstract init(): void

    abstract update(deltaTime: number): void
    abstract draw(): void
}