// write a collision detection function that detects if two rectangles are colliding
export function areRectanglesColliding(rect1: { x: number; y: number; width: number; height: number }, rect2: { x: number; y: number; width: number; height: number }): boolean {
    return (
        rect1.x < rect2.x + rect2.width &&
        rect1.x + rect1.width > rect2.x &&
        rect1.y < rect2.y + rect2.height &&
        rect1.y + rect1.height > rect2.y
    )
}

// write a collision detection function that detects if a rectangle is colliding with a circle
export function isRectangleCollidingWithCircle(rect: { x: number; y: number; width: number; height: number }, circle: { x: number; y: number; radius: number }): boolean {
    const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.width))
    const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.height))
    const distanceX = circle.x - closestX

    const distanceY = circle.y - closestY
    const distanceSquared = distanceX * distanceX + distanceY * distanceY
    return distanceSquared < circle.radius * circle.radius
}

// write a collision detection function that detects if two circles are colliding
export function areCirclesColliding(circle1: { x: number; y: number; radius: number }, circle2: { x: number; y: number; radius: number }): boolean {
    const distanceX = circle1.x - circle2.x
    const distanceY = circle1.y - circle2.y
    const distanceSquared = distanceX * distanceX + distanceY * distanceY
    const radiusSum = circle1.radius + circle2.radius
    return distanceSquared < radiusSum * radiusSum
}

// write a fuction that detects if a point is colliding with a rectangle
export function isPointCollidingWithRectangle(point: { x: number; y: number }, rect: { x: number; y: number; width: number; height: number }): boolean {
    return (
        point.x >= rect.x &&
        point.x <= rect.x + rect.width &&
        point.y >= rect.y &&
        point.y <= rect.y + rect.height
    )
}