// create a scene-manager class that will hold all the scenes in a set, along with the current scene and a method to change the scene
import { hub } from '../event-hub/event-hub.ts'
import { AppEventType } from '../event-hub/event-hub.types.ts'
import { Scene } from './scene.ts'

export class SceneManager {
    private scenes: Map<string, Scene>
    private currentScene: Scene | null

    // private hub: EventHub = EventHub.getInstance()

    constructor() {
        this.scenes = new Map<string, Scene>()
        this.currentScene = null

        hub.on(AppEventType.CHANGE_SCENE, (payload: any) => {
            console.log(`SceneManager received CHANGE_SCENE event with payload: ${payload.sceneName}`);
            this.changeScene(payload.sceneName)
        })
    }

    addScene(name: string, scene: Scene) {
        this.scenes.set(name, scene)
    }

    changeScene(name: string) {
        const scene = this.scenes.get(name)
        if (scene) {
            this.currentScene = scene
            this.currentScene.init()
        }

    }

    getCurrentScene(): Scene | null {
        return this.currentScene
    }

    // create a custom event that will be emitted by scenes when they want to change the scene, and the scene manager will listen for that event and change the scene accordingly
    emitSceneChange(name: string) {
        this.changeScene(name)
    }

}