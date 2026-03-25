export class Keyboard {
    private keysPressed: Set<string>
    private justPressedKeys: Set<string>
    constructor() {
        this.keysPressed = new Set()
        this.justPressedKeys = new Set()
        window.addEventListener('keydown', (event) => {
            if (!this.justPressedKeys.has(event.key)) {
                this.justPressedKeys.add(event.key)
            }
            this.keysPressed.add(event.key)
        })
        window.addEventListener('keyup', (event) => {
            this.keysPressed.delete(event.key)
        })

    }

    isKeyPressed(key: string): boolean {
        return this.keysPressed.has(key)
    }

    isKeyJustPressed(key: string): boolean {
        if (this.justPressedKeys.has(key)) {
            this.justPressedKeys.delete(key)
            return true
        }
        return false
    }

    getPressedKeys(): string[] {
        return Array.from(this.keysPressed)
    }

    clearPressedKeys(): void {
        this.keysPressed.clear()
        this.justPressedKeys.clear()
    }

}

// an enum for all the keys on the keyboard
export const Keys = {
    ArrowUp:  'ArrowUp',
    ArrowDown: 'ArrowDown',
    ArrowLeft: 'ArrowLeft',
    ArrowRight: 'ArrowRight',
    Space: ' ',
    Enter: 'Enter',
    Shift: 'Shift',
    Control: 'Control',
    Alt: 'Alt',
    Tab: 'Tab',
    Escape: 'Escape',
    Backspace: 'Backspace',
    Delete : 'Delete',
    KeyA: 'a',
    KeyB: 'b',
    KeyC: 'c',
    KeyD: 'd',
    KeyE: 'e',
    KeyF: 'f',
    KeyG: 'g',
    KeyH: 'h',
    KeyI: 'i',
    KeyJ: 'j',
    KeyK: 'k',
    KeyL: 'l',
    KeyM: 'm',
    KeyN: 'n',
    KeyO: 'o',
    KeyP: 'p',
    KeyQ: 'q',
    KeyR: 'r',
    KeyS: 's',
    KeyT: 't',
    KeyU: 'u',
    KeyV: 'v',
    KeyW: 'w',
    KeyX: 'x',
    KeyY: 'y',
    KeyZ: 'z',
    Digit0: '0',
    Digit1: '1',
    Digit2: '2',
    Digit3: '3',
    Digit4: '4',
    Digit5: '5',
    Digit6: '6',
    Digit7: '7',
    Digit8: '8',
    Digit9: '9'
}