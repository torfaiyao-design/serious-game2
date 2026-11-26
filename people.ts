// =====================================================================
//  people.ts  —  everyone else in the world, walking animations, and
//  the guide arrow art.
// ---------------------------------------------------------------------
//  People.tick() runs every 100 ms and returns how much anxiety the
//  world caused this tick. The biggest source is PEOPLE BEING CLOSE:
//  the nearer someone is, the more it adds, crowds add extra, and
//  bumping into someone causes a spike.
//
//  As in the other files, nothing here gets a value at the top level,
//  because main.ts runs first. spawnFor() sets everything up.
// =====================================================================
namespace People {
    let npcs: Sprite[]
    let pushers: Sprite[]
    let pushedCarts: Sprite[]
    let bannerText: string
    let bannerTicks: number
    let paTimer: number
    let bumpCooldown: number
    let currentLevel: number

    // ---------- art ----------
    // person placeholder colours: 3 hair, d skin, a shirt, 8 trousers
    function downIdle(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . f f f f . . . . . .
            . . . . . f 3 3 3 3 f . . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f d d d d d d f . . . .
            . . . . f d f d d f d f . . . .
            . . . . f d d d d d d f . . . .
            . . . . . f d d d d f . . . . .
            . . . . f a a a a a a f . . . .
            . . . f a a a a a a a a f . . .
            . . . f d a a a a a a d f . . .
            . . . . f 8 8 8 8 8 8 f . . . .
            . . . . f 8 8 f f 8 8 f . . . .
            . . . . f f . . . . f f . . . .
            . . . c c c c c c c c c c . . .
        `
    }
    function downA(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . f f f f . . . . . .
            . . . . . f 3 3 3 3 f . . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f d d d d d d f . . . .
            . . . . f d f d d f d f . . . .
            . . . . f d d d d d d f . . . .
            . . . . . f d d d d f . . . . .
            . . . . f a a a a a a f . . . .
            . . . f a a a a a a a a f . . .
            . . . f d a a a a a a d f . . .
            . . . . f 8 8 8 8 8 8 f . . . .
            . . . . f 8 8 f . f f . . . . .
            . . . . f f . . . . . . . . . .
            . . . c c c c c c c c c c . . .
        `
    }
    function downB(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . f f f f . . . . . .
            . . . . . f 3 3 3 3 f . . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f d d d d d d f . . . .
            . . . . f d f d d f d f . . . .
            . . . . f d d d d d d f . . . .
            . . . . . f d d d d f . . . . .
            . . . . f a a a a a a f . . . .
            . . . f a a a a a a a a f . . .
            . . . f d a a a a a a d f . . .
            . . . . f 8 8 8 8 8 8 f . . . .
            . . . . . f f . f 8 8 f . . . .
            . . . . . . . . . . f f . . . .
            . . . c c c c c c c c c c . . .
        `
    }
    function upIdle(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . f f f f . . . . . .
            . . . . . f 3 3 3 3 f . . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . . f d d d d f . . . . .
            . . . . f a a a a a a f . . . .
            . . . f a a a a a a a a f . . .
            . . . f d a a a a a a d f . . .
            . . . . f 8 8 8 8 8 8 f . . . .
            . . . . f 8 8 f f 8 8 f . . . .
            . . . . f f . . . . f f . . . .
            . . . c c c c c c c c c c . . .
        `
    }
    function upA(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . f f f f . . . . . .
            . . . . . f 3 3 3 3 f . . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . . f d d d d f . . . . .
            . . . . f a a a a a a f . . . .
            . . . f a a a a a a a a f . . .
            . . . f d a a a a a a d f . . .
            . . . . f 8 8 8 8 8 8 f . . . .
            . . . . f 8 8 f . f f . . . . .
            . . . . f f . . . . . . . . . .
            . . . c c c c c c c c c c . . .
        `
    }
    function upB(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . f f f f . . . . . .
            . . . . . f 3 3 3 3 f . . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . . f d d d d f . . . . .
            . . . . f a a a a a a f . . . .
            . . . f a a a a a a a a f . . .
            . . . f d a a a a a a d f . . .
            . . . . f 8 8 8 8 8 8 f . . . .
            . . . . . f f . f 8 8 f . . . .
            . . . . . . . . . . f f . . . .
            . . . c c c c c c c c c c . . .
        `
    }
    function sideIdle(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . f f f f . . . . . .
            . . . . . f 3 3 3 3 f . . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f d d 3 3 3 3 f . . . .
            . . . . f d f 3 3 3 3 f . . . .
            . . . . f d d 3 3 3 3 f . . . .
            . . . . . f d d 3 3 f . . . . .
            . . . . . f a a a a f . . . . .
            . . . . f a a a a a a f . . . .
            . . . . f d a a a a a f . . . .
            . . . . . f 8 8 8 8 f . . . . .
            . . . . . f 8 8 8 f . . . . . .
            . . . . . f f f f . . . . . . .
            . . . c c c c c c c c c c . . .
        `
    }
    function sideA(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . f f f f . . . . . .
            . . . . . f 3 3 3 3 f . . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f d d 3 3 3 3 f . . . .
            . . . . f d f 3 3 3 3 f . . . .
            . . . . f d d 3 3 3 3 f . . . .
            . . . . . f d d 3 3 f . . . . .
            . . . . . f a a a a f . . . . .
            . . . . f a a a a a a f . . . .
            . . . . f d a a a a a f . . . .
            . . . . . f 8 8 8 8 f . . . . .
            . . . . f 8 8 . f 8 f . . . . .
            . . . . f f . . . f f . . . . .
            . . . c c c c c c c c c c . . .
        `
    }
    function sideB(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . f f f f . . . . . .
            . . . . . f 3 3 3 3 f . . . . .
            . . . . f 3 3 3 3 3 3 f . . . .
            . . . . f d d 3 3 3 3 f . . . .
            . . . . f d f 3 3 3 3 f . . . .
            . . . . f d d 3 3 3 3 f . . . .
            . . . . . f d d 3 3 f . . . . .
            . . . . . f a a a a f . . . . .
            . . . . f a a a a a a f . . . .
            . . . . f d a a a a a f . . . .
            . . . . . f 8 8 8 8 f . . . . .
            . . . . . . f 8 8 f . . . . . .
            . . . . . . f f f . . . . . . .
            . . . c c c c c c c c c c . . .
        `
    }
    function babyCartImage(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . f f f . . . . . . .
            . . . . . f d d d f . . . . . .
            . . . . . f d f d f . . . . . .
            . . f . . f d d d f . . . . . .
            . . f . . . f 3 f . . . . . . .
            . . f f f f f f f f f f f f . .
            . . f b 1 b 1 b 1 b 1 b 1 f . .
            . . f 1 b 3 3 3 3 3 3 b 1 f . .
            . . f b 1 b 1 b 1 b 1 b 1 f . .
            . . . f 1 b 1 b 1 b 1 b f . . .
            . . . . f f f f f f f f . . . .
            . . . . f . . . . . . f . . . .
            . . . f f f . . . . f f f . . .
            . . . . f . . . . . . f . . . .
        `
    }
    function cartImage(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . 2 . 5 . . . . . . .
            . . . . 7 2 2 5 5 4 7 7 . . . .
            . . f . 7 7 5 5 4 7 7 7 . . . .
            . . f . f f f f f f f f . . . .
            . . f f f f f f f f f f f f . .
            . . f b 1 b 1 b 1 b 1 b 1 f . .
            . . f 1 b 1 b 1 b 1 b 1 b f . .
            . . f b 1 b 1 b 1 b 1 b 1 f . .
            . . . f 1 b 1 b 1 b 1 b f . . .
            . . . . f f f f f f f f . . . .
            . . . . f . . . . . . f . . . .
            . . . f f f . . . . f f f . . .
            . . . . f . . . . . . f . . . .
        `
    }
    function carImage(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . f f f f f f . . . . .
            . . . . f 9 9 f 9 9 9 f . . . .
            . . . f 9 9 9 f 9 9 9 9 f . . .
            . f f f f f f f f f f f f f f .
            f 2 2 2 2 2 2 2 2 2 2 2 2 2 5 f
            f 2 2 2 2 2 2 2 2 2 2 2 2 2 2 f
            f 2 2 2 2 2 2 2 2 2 2 2 2 2 2 f
            . f f 2 f f f f 2 f f f f 2 f .
            . . f f 1 f . . f f 1 f . . . .
            . . . f f f . . . f f f . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `
    }
    function dogImage(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . f f . . . .
            . . . . . . . . . f e e f . . .
            . e . . . . . . . f e f e f . .
            e . e e e e e e e e e e e e f .
            . . e e e e e e e e e e e f . .
            . . e e e e e e e e e e e . . .
            . . e . e . . . . . e . e . . .
            . . e . e . . . . . e . e . . .
            . . f . f . . . . . f . f . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `
    }
    function trainImage(): Image {
        return img`
            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
            . f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f .
            f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
            f 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 f
            f 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 f
            f 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 1 1 1 1 9 9 9 9 f
            f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
            f 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 f
            f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
            f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
            f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f
            . f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f .
            . . . f f f . . f f f . . . . f f f . . f f f . . . . f f f . . f f f . . . . f f f . . f f f .
            . . . f f f . . f f f . . . . f f f . . f f f . . . . f f f . . f f f . . . . f f f . . f f f .
            . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
        `
    }

    /** Guide arrow: 0 = right, then counter-clockwise in 45 degree steps. */
    export function arrowImage(d: number): Image {
        if (d == 0) return img`
            . . . . f . . . . .
            . . . . f f . . . .
            . . . . f 5 f . . .
            f f f f f 5 5 f . .
            f 5 5 5 5 5 5 5 f .
            f 5 5 5 5 5 5 5 f .
            f f f f f 5 5 f . .
            . . . . f 5 f . . .
            . . . . f f . . . .
            . . . . f . . . . .
        `
        if (d == 1) return img`
            . . . . f f f f f f
            . . . . f 5 5 5 5 f
            . . . . . f 5 5 5 f
            . . . . f 5 5 5 5 f
            . . . f 5 5 5 f 5 f
            . . f 5 5 5 f . f f
            . f 5 5 5 f . . . .
            f 5 5 5 f . . . . .
            f 5 5 f . . . . . .
            f f f . . . . . . .
        `
        if (d == 2) return img`
            . . . . . . . . . .
            . . . . f f . . . .
            . . . f 5 5 f . . .
            . . f 5 5 5 5 f . .
            . f 5 5 5 5 5 5 f .
            f f f f 5 5 f f f f
            . . . f 5 5 f . . .
            . . . f 5 5 f . . .
            . . . f 5 5 f . . .
            . . . f f f f . . .
        `
        if (d == 3) return img`
            f f f f f f . . . .
            f 5 5 5 5 f . . . .
            f 5 5 5 f . . . . .
            f 5 5 5 5 f . . . .
            f 5 f 5 5 5 f . . .
            f f . f 5 5 5 f . .
            . . . . f 5 5 5 f .
            . . . . . f 5 5 5 f
            . . . . . . f 5 5 f
            . . . . . . . f f f
        `
        if (d == 4) return img`
            . . . . . f . . . .
            . . . . f f . . . .
            . . . f 5 f . . . .
            . . f 5 5 f f f f f
            . f 5 5 5 5 5 5 5 f
            . f 5 5 5 5 5 5 5 f
            . . f 5 5 f f f f f
            . . . f 5 f . . . .
            . . . . f f . . . .
            . . . . . f . . . .
        `
        if (d == 5) return img`
            . . . . . . . f f f
            . . . . . . f 5 5 f
            . . . . . f 5 5 5 f
            . . . . f 5 5 5 f .
            f f . f 5 5 5 f . .
            f 5 f 5 5 5 f . . .
            f 5 5 5 5 f . . . .
            f 5 5 5 f . . . . .
            f 5 5 5 5 f . . . .
            f f f f f f . . . .
        `
        if (d == 6) return img`
            . . . f f f f . . .
            . . . f 5 5 f . . .
            . . . f 5 5 f . . .
            . . . f 5 5 f . . .
            f f f f 5 5 f f f f
            . f 5 5 5 5 5 5 f .
            . . f 5 5 5 5 f . .
            . . . f 5 5 f . . .
            . . . . f f . . . .
            . . . . . . . . . .
        `
        return img`
            f f f . . . . . . .
            f 5 5 f . . . . . .
            f 5 5 5 f . . . . .
            . f 5 5 5 f . . . .
            . . f 5 5 5 f . f f
            . . . f 5 5 5 f 5 f
            . . . . f 5 5 5 5 f
            . . . . . f 5 5 5 f
            . . . . f 5 5 5 5 f
            . . . . f f f f f f
        `
    }

    function recolor(im: Image, hair: number, skin: number, shirt: number, pants: number): Image {
        const out = im.clone()
        out.replace(3, hair)
        out.replace(13, skin)
        out.replace(10, shirt)
        out.replace(8, pants)
        return out
    }

    /** Walk frames: [down, up, left, right][idle, step A, step B]. */
    export function personFrames(hair: number, skin: number, shirt: number, pants: number): Image[][] {
        const base = [[downIdle(), downA(), downB()], [upIdle(), upA(), upB()], [sideIdle(), sideA(), sideB()]]
        const out: Image[][] = []
        for (let d = 0; d < 3; d++) {
            const row: Image[] = []
            for (let f = 0; f < 3; f++) row.push(recolor(base[d][f], hair, skin, shirt, pants))
            out.push(row)
        }
        const right: Image[] = []
        for (let f = 0; f < 3; f++) {
            const im = out[2][f].clone()
            im.flipX()
            right.push(im)
        }
        out.push(right)
        return out
    }

    /** The one person you control: orange hoodie, dark hair. */
    export function playerFrames(): Image[][] {
        return personFrames(15, 13, 4, 8)
    }

    /** Sets up a sprite so animate() can drive it. */
    export function setupAnimation(s: Sprite, frames: Image[][]) {
        s.data["frames"] = frames
        s.data["dir"] = 0
        s.data["step"] = 0
        s.data["key"] = -1
    }

    /** Picks the right walking frame for a sprite moving by (mx, my). */
    export function animate(s: Sprite, mx: number, my: number) {
        const frames: Image[][] = s.data["frames"]
        let dir: number = s.data["dir"]
        let step: number = s.data["step"]
        if (mx != 0 || my != 0) {
            if (Math.abs(mx) > Math.abs(my)) dir = mx < 0 ? 2 : 3
            else dir = my < 0 ? 1 : 0
            step++
        } else {
            step = 0
        }
        const phase = Math.floor(step / 5) % 4
        const f = phase == 1 ? 1 : (phase == 3 ? 2 : 0)
        const key = dir * 3 + f
        const oldKey: number = s.data["key"]
        if (key != oldKey) {
            s.setImage(frames[dir][f])
            s.data["key"] = key
        }
        s.data["dir"] = dir
        s.data["step"] = step
    }

    // ---------- spawning ----------
    function makeSprite(im: Image, type: string, loc: tiles.Location): Sprite {
        const s = sprites.create(im, SpriteKind.NPC)
        tiles.placeOnTile(s, loc)
        s.data["type"] = type
        s.data["timer"] = randint(5, 25)
        s.data["crying"] = false
        s.setBounceOnWall(true)
        s.z = 5
        npcs.push(s)
        return s
    }

    function makePerson(type: string, loc: tiles.Location): Sprite {
        const hair = [14, 15, 4, 5, 12, 1, 14, 15]
        const skin = [13, 14, 13, 4, 14, 13, 4, 14]
        const shirt = [2, 7, 9, 6, 11, 5, 1, 3, 12]
        const pants = [8, 12, 15, 6]
        const fr = personFrames(hair[randint(0, 7)], skin[randint(0, 7)],
            type == "staff" ? 7 : shirt[randint(0, 8)], pants[randint(0, 3)])
        const s = makeSprite(fr[0][0], type, loc)
        setupAnimation(s, fr)
        return s
    }

    /** Several people at random spots on tiles whose letter is in `on`. */
    function crowd(type: string, n: number, on: string, sc: number, sr: number) {
        const spots = StoreMap.randomSpots(n, sc, sr, on, 5, 3)
        for (const loc of spots) makePerson(type, loc)
    }

    function addCart(col: number, row: number, speed: number) {
        const c = makeSprite(cartImage(), "cart", tiles.getTileLocation(col, row))
        c.vx = speed
        const p = sprites.create(image.create(16, 16), SpriteKind.NPC)
        setupAnimation(p, personFrames(15, 13, 6, 8))
        p.setFlag(SpriteFlag.Ghost, true)
        p.z = 5
        pushers.push(p)
        pushedCarts.push(c)
    }

    function addCar(row: number, speed: number) {
        const colors = [2, 8, 5, 7, 1, 4, 10]
        const im = carImage().clone()
        im.replace(2, colors[randint(0, colors.length - 1)])
        if (speed < 0) im.flipX()
        const c = makeSprite(im, "car", tiles.getTileLocation(randint(1, StoreMap.WIDTH - 2), row))
        c.setFlag(SpriteFlag.Ghost, true)
        c.setBounceOnWall(false)
        c.data["speed"] = speed
        c.vx = speed
    }

    /** Creates everyone for level i. (sc, sr) is where the player starts. */
    export function spawnFor(i: number, sc: number, sr: number) {
        npcs = []
        pushers = []
        pushedCarts = []
        bannerText = ""
        bannerTicks = 0
        paTimer = 60
        bumpCooldown = 0
        currentLevel = i
        if (i == 0) {                                   // grocery store
            crowd("shopper", 11, ".L", sc, sr)
            const b = StoreMap.randomSpots(1, sc, sr, ".", 10, 0)
            if (b.length > 0) {
                makeSprite(babyCartImage(), "baby", b[0])
                makePerson("shopper", b[0])
            }
            addCart(10, 2, 25)
            addCart(30, 20, -25)
            const tills = [9, 17, 31, 39]
            for (const c of tills) {
                const s = makePerson("staff", tiles.getTileLocation(c, 23))
                s.setBounceOnWall(false)
            }
        } else if (i == 1) {                            // busy street
            crowd("shopper", 16, "=", sc, sr)
            const lanes = [12, 13, 16, 17]
            for (let k = 0; k < 7; k++) {
                const lane = lanes[k % 4]
                addCar(lane, lane < 14 ? -randint(45, 60) : randint(45, 60))
            }
        } else if (i == 2) {                            // train station
            crowd("shopper", 18, "=P", sc, sr)
            const b = StoreMap.randomSpots(1, sc, sr, "P", 10, 0)
            if (b.length > 0) {
                makeSprite(babyCartImage(), "baby", b[0])
                makePerson("shopper", b[0])
            }
            const office = [21, 25]
            for (const c of office) {
                const s = makePerson("staff", tiles.getTileLocation(c, 3))
                s.setBounceOnWall(false)
            }
            const t = sprites.create(trainImage(), SpriteKind.NPC)
            t.setFlag(SpriteFlag.Ghost, true)       // ghost first: it waits off the map
            t.x = StoreMap.WIDTH * 16 + 48
            t.y = 25 * 16 + 8
            t.z = 5
            t.data["type"] = "train"
            t.data["timer"] = 40
            npcs.push(t)
        } else if (i == 3) {                            // park
            crowd("shopper", 6, "=g", sc, sr)
            crowd("kid", 4, "f", sc, sr)
            const d = StoreMap.randomSpots(3, sc, sr, "g", 8, 6)
            for (const loc of d) makeSprite(dogImage(), "dog", loc)
        } else {                                        // your building
            crowd("shopper", 5, ".c", sc, sr)
            const s = makePerson("staff", tiles.getTileLocation(32, 22))
            s.setBounceOnWall(false)
        }
    }

    // ---------- behaviour ----------
    function wander(s: Sprite, speed: number) {
        const choice = randint(0, 4)
        s.vx = choice == 1 ? speed : (choice == 2 ? -speed : 0)
        s.vy = choice == 3 ? speed : (choice == 4 ? -speed : 0)
    }

    function beep(freq: number, ms: number) {
        music.play(music.tonePlayable(freq, ms), music.PlaybackMode.InBackground)
    }

    function isPerson(type: string): boolean {
        return type == "shopper" || type == "staff" || type == "kid"
    }

    /** Text for the station announcement banner ("" when none). */
    export function banner(): string {
        return bannerTicks > 0 ? bannerText : ""
    }

    /** Animations and cart pushers. Call every frame. */
    export function frame() {
        for (let i = 0; i < pushers.length; i++) {
            const c = pushedCarts[i]
            pushers[i].y = c.y
            pushers[i].x = c.vx >= 0 ? c.x - 12 : c.x + 12
            animate(pushers[i], c.vx, 0)
        }
        for (const s of npcs) {
            const type: string = s.data["type"]
            if (isPerson(type)) animate(s, s.vx, s.vy)
        }
    }

    /**
     * Moves everyone, plays their sounds and returns the anxiety they
     * caused near the player during this 100 ms tick.
     */
    export function tick(player: Sprite): number {
        const px = player.x
        const py = player.y
        const W = StoreMap.WIDTH * 16
        const playerOn = StoreMap.charAtPixel(px, py)
        let noise = 0
        let near = 0
        if (bumpCooldown > 0) bumpCooldown--

        for (const s of npcs) {
            const type: string = s.data["type"]
            let timer: number = s.data["timer"]
            timer--
            const dx = s.x - px
            const dy = s.y - py
            const d = Math.sqrt(dx * dx + dy * dy)

            // people keep out of calm spaces, goals and traffic (crosswalks are fine)
            if (type != "car" && type != "train") {
                const ahead = StoreMap.charAtPixel(s.x + s.vx / 4, s.y + s.vy / 4)
                if (ahead == "Q" || ahead == "E" || ahead == "r" || ahead == "h" || ahead == "y") {
                    s.vx = -s.vx
                    s.vy = -s.vy
                }
            }

            // personal space: the closer someone is, the worse it feels
            if (isPerson(type)) {
                if (d < 48) {
                    noise += 0.45 * (1 - d / 48)
                    near++
                }
                if (d < 12 && bumpCooldown == 0) {
                    noise += 6
                    bumpCooldown = 15
                    player.sayText("sorry!", 700)
                    s.sayText("hey!", 700)
                    beep(220, 80)
                }
            }

            if (type == "shopper") {
                if (timer <= 0) { wander(s, 20); timer = randint(10, 30) }
                if (d < 48 && Math.percentChance(3)) s.sayText("...", 600)
            } else if (type == "kid") {
                if (timer <= 0) { wander(s, 40); timer = randint(5, 12) }
                if (d < 64 && Math.percentChance(6)) {
                    noise += 0.6
                    s.sayText("WHEE", 400)
                    beep(randint(1300, 1700), 90)
                }
            } else if (type == "dog") {
                if (timer <= 0) { wander(s, 35); timer = randint(5, 15) }
                if (d < 80 && Math.percentChance(8)) {
                    noise += 1.5 * (1 - d / 80)
                    s.sayText("WOOF", 400)
                    beep(320, 70)
                    beep(260, 90)
                }
            } else if (type == "baby") {
                if (timer <= 0) {
                    const crying = !s.data["crying"]
                    s.data["crying"] = crying
                    timer = crying ? randint(40, 80) : randint(30, 60)
                    wander(s, 10)
                }
                if (s.data["crying"] && d < 110) {
                    noise += 1.4 * (1 - d / 110)
                    if (Math.percentChance(25)) s.sayText("WAAH", 400)
                    if (Math.percentChance(35)) beep(randint(850, 1250), 180)
                }
            } else if (type == "cart") {
                if (d < 96) {
                    noise += 1.0 * (1 - d / 96)
                    if (Math.percentChance(40)) beep(randint(2200, 2600), 40)
                }
            } else if (type == "staff") {
                if (d < 80 && Math.percentChance(30)) {
                    noise += 0.6 * (1 - d / 80)
                    beep(1800, 70)
                }
            } else if (type == "car") {
                const speed: number = s.data["speed"]
                const ahead = speed > 0 ? -dx : dx              // player distance in front of the car
                const sameLanes = Math.abs(dy) < 24
                const stopForPlayer = playerOn == "z" && ahead > 0 && ahead < 56 && sameLanes
                s.vx = stopForPlayer ? 0 : speed
                if (stopForPlayer && Math.percentChance(4)) {   // impatient honk
                    noise += 0.6
                    beep(440, 150)
                }
                if ((playerOn == "r" || playerOn == "h") && ahead > 0 && ahead < 64 && Math.abs(dy) < 16) {
                    noise += 1.2
                    if (Math.percentChance(30)) beep(400, 200)
                }
                if (Math.abs(dx) < 14 && Math.abs(dy) < 10 && !stopForPlayer) {
                    noise += 10                                  // near miss!
                    beep(380, 300)
                    player.sayText("!!", 500)
                    const push = py < s.y ? -14 : 14
                    if (!StoreMap.isSolidPixel(px, py + push)) player.y = py + push
                }
                if (d < 64) noise += 0.2 * (1 - d / 64)
                if (s.x < -16) s.x = W + 16
                if (s.x > W + 16) s.x = -16
            } else if (type == "train") {
                if (s.vx == 0) {
                    if (timer <= 0) { s.x = W + 48; s.vx = -110 }
                } else if (s.x < -48) {
                    s.vx = 0
                    timer = randint(80, 160)
                }
                if (s.vx != 0 && Math.abs(dx) < 160) {
                    noise += 1.2 * (1 - Math.abs(dx) / 160)
                    if (Math.percentChance(50)) beep(randint(55, 90), 120)
                }
            }
            s.data["timer"] = timer
        }
        if (near >= 3) noise += 0.3 * (near - 2)        // crowded

        // station announcements
        if (currentLevel == 2) {
            paTimer--
            if (paTimer <= 0) {
                const msgs = ["* DING DONG *", "PLATFORM CHANGE!", "TRAIN 7 NOW DEPARTING", "STAND BEHIND THE LINE", "DELAYED: 10 MINUTES"]
                bannerText = msgs[randint(0, msgs.length - 1)]
                bannerTicks = 30
                paTimer = randint(120, 200)
                beep(659, 300)
                beep(523, 400)
            }
        }
        if (bannerTicks > 0) {
            bannerTicks--
            if (bannerTicks > 20) noise += 0.8
        }
        return noise
    }
}