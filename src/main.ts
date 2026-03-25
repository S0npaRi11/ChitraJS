import './style.css'

// import game class and use it to instantiate the canvas
import { Game } from './game/game.ts'
import { EventHub } from './event-hub/event-hub.ts'

const canvas = document.getElementById('canvas') as HTMLCanvasElement
const game = new Game(canvas)
const hub = new EventHub()

game.start()



// setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
