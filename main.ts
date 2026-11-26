// =====================================================================
//  DARK KITCHEN  —  The Way Home
//  main.ts : menu, story, player, anxiety, overload effects, HUD
// ---------------------------------------------------------------------
//  Files: main.ts (this) · map.ts (tiles + map tools) · levels.ts (the 5
//  levels + story) · people.ts (everyone else, animation, arrow art)
//
//  Arrows = walk · B = noise-cancelling headphones · A = choose in menus
//
//  The ANXIETY bar (top right) rises when people come close, in crowds,
//  when you bump into someone, and with noise: lights, babies, carts,
//  traffic, trains, dogs. As it rises the game fights you: camera shake,
//  laggy controls, clashing sounds, a racing heartbeat, shrinking vision,
//  a list that's hard to read and an arrow that's hard to follow.
//  Calm spaces (blue floor) and headphones help.
// =====================================================================

namespace SpriteKind {
    export const NPC = SpriteKind.create()
    export const Item = SpriteKind.create()
    export const Overlay = SpriteKind.create()
    export const Arrow = SpriteKind.create()
}

// ---------- settings you can tweak ----------
const PLAYER_SPEED = 60
const MAX_DELAY_FRAMES = 18     // worst input lag (~0.6 s)
const BATTERY_DRAIN = 0.6       // per 100 ms while headphones are on
const SHUTDOWN_MS = 4000
const CARRY_OVER = 0.3          // story mode: part of your anxiety follows you to the next level

// ---------- state ----------
let state = "menu"              // "menu" | "play" | "busy"
let menuIndex = 0
let storyMode = false
let level = 0
let anxiety = 0                 // 0..100
let battery = 100
let headphones = false
let shutdown = false
let levelShutdowns = 0
let shutdownLog: number[] = []
let inputDelay = 0
let inputQueue: number[] = []
let heartbeatCounter = 0
let visionRadius = 0
let arrowWobble = 0
let arrowDir = -1
let itemNames: string[] = []
let collected: boolean[] = []
let itemSprites: Sprite[] = []

// ---------- persistent sprites ----------
scene.setBackgroundColor(15)
const player = sprites.create(image.create(16, 16), SpriteKind.Player)
People.setupAnimation(player, People.playerFrames())
People.animate(player, 0, 0)
player.z = 10
player.setFlag(SpriteFlag.Invisible, true)

const arrow = sprites.create(People.arrowImage(0), SpriteKind.Arrow)
arrow.setFlag(SpriteFlag.Ghost, true)
arrow.setFlag(SpriteFlag.Invisible, true)
arrow.z = 60

const mask = image.create(160, 120)           // black screen with a hole = shrinking vision
const overlay = sprites.create(mask, SpriteKind.Overlay)
overlay.setFlag(SpriteFlag.RelativeToCamera, true)
overlay.setFlag(SpriteFlag.Ghost, true)
overlay.setFlag(SpriteFlag.Invisible, true)
overlay.z = 50

function menuCount(): number {
    return Levels.count() + 1
}

function menuLabel(i: number): string {
    if (i == 0) return "Story: The Way Home"
    return i + "  " + Levels.name(i - 1)
}

// ---------- level flow ----------
function clearLevel() {
    for (const s of sprites.allOfKind(SpriteKind.NPC)) s.destroy()
    for (const s of sprites.allOfKind(SpriteKind.Item)) s.destroy()
    itemSprites = []
    player.vx = 0
    player.vy = 0
}

function hideWorld() {
    player.setFlag(SpriteFlag.Invisible, true)
    arrow.setFlag(SpriteFlag.Invisible, true)
    overlay.setFlag(SpriteFlag.Invisible, true)
}

function refreshGuide() {
    const cols: number[] = []
    const rws: number[] = []
    for (let i = 0; i < itemSprites.length; i++) {
        if (!collected[i]) {
            cols.push(Math.floor(itemSprites[i].x / 16))
            rws.push(Math.floor(itemSprites[i].y / 16))
        }
    }
    if (cols.length == 0) {
        const ex = StoreMap.exitTiles()
        for (let i = 0; i < ex.length; i += 2) {
            cols.push(ex[i])
            rws.push(ex[i + 1])
        }
    }
    StoreMap.computeFlow(cols, rws)
}

function startLevel(i: number) {
    state = "busy"
    clearLevel()
    level = i
    StoreMap.build(Levels.layout(i))
    const sc = Levels.startCol(i)
    const sr = Levels.startRow(i)
    tiles.placeOnTile(player, tiles.getTileLocation(sc, sr))
    scene.cameraFollowSprite(player)

    // shopping list, scattered at random every time
    itemNames = Levels.items(i)
    collected = []
    const spots = StoreMap.randomSpots(itemNames.length + 1, sc, sr, ".=Pcgf", 10, 7)
    for (let k = 0; k < spots.length; k++) {
        const isBonus = k == itemNames.length
        const it = sprites.create(isBonus ? Levels.itemImage("Battery") : Levels.itemImage(itemNames[k]), SpriteKind.Item)
        tiles.placeOnTile(it, spots[k])
        it.data["index"] = isBonus ? -1 : k
        if (!isBonus) {
            itemSprites.push(it)
            collected.push(false)
        }
    }
    People.spawnFor(i, sc, sr)
    refreshGuide()

    anxiety = storyMode ? Math.round(anxiety * CARRY_OVER) : 0
    levelShutdowns = 0
    headphones = false
    shutdown = false
    music.setVolume(128)
    inputQueue = []
    inputDelay = 0
    visionRadius = 0
    arrowDir = -1
    player.setFlag(SpriteFlag.Invisible, false)
    arrow.setFlag(SpriteFlag.Invisible, false)
    game.showLongText(Levels.intro(i), DialogLayout.Full)
    state = "play"
}

function backToMenu() {
    clearLevel()
    hideWorld()
    state = "menu"
}

function finishLevel() {
    state = "busy"
    music.stopAllSounds()
    shutdownLog.push(levelShutdowns)
    clearLevel()
    hideWorld()
    if (storyMode && level < Levels.count() - 1) {
        game.showLongText(Levels.outro(level), DialogLayout.Full)
        startLevel(level + 1)
    } else if (storyMode) {
        let log = ""
        for (let i = 0; i < shutdownLog.length; i++) log += + Levels.name(i) + ": " + shutdownLog[i]
        game.showLongText(
            "You're home. The door clicks shut. It's quiet.Shutdowns on the way:" + log +
            "For many people with anxiety, autism, ADHD or sensory processing differences, " +
            "an ordinary trip home can feel like this." +
            "What helps: calm spaces, headphones, personal space, patience, and not being rushed.",
            DialogLayout.Full)
        game.over(true)
    } else {
        game.showLongText(Levels.outro(level) + "\n\nShutdowns: " + levelShutdowns, DialogLayout.Full)
        backToMenu()
    }
}

function startShutdown() {
    shutdown = true
    levelShutdowns++
    player.vx = 0
    player.vy = 0
    music.stopAllSounds()
    player.sayText("too much...", 2500)
    control.runInParallel(function () {
        pause(SHUTDOWN_MS)
        anxiety = 60
        shutdown = false
        player.sayText("ok. breathe.", 1500)
    })
}

function tone(freq: number, ms: number) {
    music.play(music.tonePlayable(freq, ms), music.PlaybackMode.InBackground)
}

// ---------- menu controls ----------
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (state == "menu") menuIndex = (menuIndex + menuCount() - 1) % menuCount()
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    if (state == "menu") menuIndex = (menuIndex + 1) % menuCount()
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (state != "menu") return
    storyMode = menuIndex == 0
    shutdownLog = []
    anxiety = 0
    battery = 100
    startLevel(storyMode ? 0 : menuIndex - 1)
})

// ---------- headphones ----------
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (state != "play" || shutdown) return
    if (!headphones && battery <= 0) {
        player.sayText("battery dead", 1000)
        return
    }
    headphones = !headphones
    music.setVolume(headphones ? 30 : 128)
})

// ---------- picking things up ----------
sprites.onOverlap(SpriteKind.Player, SpriteKind.Item, function (p, it) {
    if (state != "play") return
    const idx: number = it.data["index"]
    it.destroy()
    if (idx < 0) {
        battery = Math.min(100, battery + 60)
        player.sayText("headphones charged", 900)
        tone(880, 120)
        return
    }
    collected[idx] = true
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.InBackground)
    refreshGuide()
})

function allCollected(): boolean {
    for (const c of collected) if (!c) return false
    return true
}

// ---------- every frame: movement, animation, vision, arrow ----------
game.onUpdate(function () {
    if (state != "play") {
        player.vx = 0
        player.vy = 0
        return
    }
    let dx = 0
    let dy = 0
    if (!shutdown) {
        if (controller.left.isPressed()) dx -= 1
        if (controller.right.isPressed()) dx += 1
        if (controller.up.isPressed()) dy -= 1
        if (controller.down.isPressed()) dy += 1
    }
    // input lag: the oldest queued input is the one that moves you
    inputQueue.push(dx)
    inputQueue.push(dy)
    while (inputQueue.length > (inputDelay + 1) * 2) {
        inputQueue.shift()
        inputQueue.shift()
    }
    let mx = 0
    let my = 0
    if (!shutdown) {
        mx = inputQueue[0]
        my = inputQueue[1]
    }
    player.vx = mx * PLAYER_SPEED
    player.vy = my * PLAYER_SPEED
    // corner assist: slide toward the middle of the row/column you walk along
    if (mx != 0 && my == 0) {
        player.y += Math.max(-1, Math.min(1, Math.floor(player.y / 16) * 16 + 8 - player.y))
    } else if (my != 0 && mx == 0) {
        player.x += Math.max(-1, Math.min(1, Math.floor(player.x / 16) * 16 + 8 - player.x))
    }
    People.animate(player, mx, my)
    People.frame()

    // shrinking vision
    if (visionRadius > 0) {
        const cx = player.x - scene.cameraProperty(CameraProperty.Left)
        const cy = player.y - scene.cameraProperty(CameraProperty.Top)
        mask.fill(15)
        mask.fillCircle(cx, cy, visionRadius, 0)
        overlay.setFlag(SpriteFlag.Invisible, false)
    } else {
        overlay.setFlag(SpriteFlag.Invisible, true)
    }

    // guide arrow
    let tx = player.x
    let ty = player.y
    const g = StoreMap.guidePoint(player.x, player.y, 4)
    if (g.length == 2) {
        tx = g[0]
        ty = g[1]
    } else {
        for (let i = 0; i < itemSprites.length; i++) {
            if (!collected[i]) { tx = itemSprites[i].x; ty = itemSprites[i].y; break }
        }
    }
    let ang = Math.atan2(player.y - ty, tx - player.x) + arrowWobble
    let d = Math.round(ang / (Math.PI / 4))
    d = ((d % 8) + 8) % 8
    if (d != arrowDir) {
        arrow.setImage(People.arrowImage(d))
        arrowDir = d
    }
    arrow.x = player.x + Math.cos(ang) * 16
    arrow.y = player.y - Math.sin(ang) * 16

    if (allCollected() && StoreMap.charAtPixel(player.x, player.y) == "E") finishLevel()
})

// ---------- anxiety system (every 100 ms) ----------
game.onUpdateInterval(100, function () {
    if (state != "play") return
    const inCalm = StoreMap.charAtPixel(player.x, player.y) == "Q"

    // 1. the world
    StoreMap.tickLights(6 + anxiety / 8)
    let gain = 0
    gain += 0.45 * StoreMap.flickersNear(player.x, player.y, 56)
    gain += People.tick(player)
    gain += StoreMap.tileNoise(player.x, player.y)
    gain += Levels.backgroundStress(level)

    // 2. coping
    if (headphones) {
        gain *= 0.25
        battery = Math.max(0, battery - BATTERY_DRAIN)
        if (battery <= 0) {
            headphones = false
            music.setVolume(128)
            player.sayText("battery dead", 1000)
        }
    }
    if (inCalm) {
        gain *= 0.2
        anxiety -= 2
        battery = Math.min(100, battery + 0.3)
    } else {
        anxiety -= 0.1 + anxiety * 0.004             // you calm down faster the higher it is
    }
    if (!shutdown) anxiety += gain
    anxiety = Math.max(0, Math.min(100, anxiety))
    if (anxiety >= 100 && !shutdown) startShutdown()

    // 3. the game fights back
    const calm = headphones || inCalm
    if (calm || anxiety < 35) {
        inputDelay = 0
    } else {
        inputDelay = Math.min(MAX_DELAY_FRAMES,
            Math.floor((anxiety - 35) / 65 * MAX_DELAY_FRAMES) + randint(0, Math.floor(anxiety / 20)))
    }
    if (!calm && anxiety > 45 && Math.percentChance(anxiety - 40)) {
        scene.cameraShake(Math.max(1, Math.floor((anxiety - 30) / 20)), 150)
    }
    if (shutdown) visionRadius = 14
    else if (anxiety < 50) visionRadius = 0
    else visionRadius = Math.round(100 - (anxiety - 50) * 1.4)

    arrowWobble = (!calm && anxiety > 70) ? (Math.random() - 0.5) * (anxiety - 70) / 30 * 1.6 : 0

    if (!shutdown && anxiety > 35 && Math.percentChance(anxiety / 4)) {
        const f = randint(300, 900)
        tone(f, randint(80, 300))
        tone(Math.round(f * 1.06), randint(80, 300))
        if (anxiety > 70) tone(Math.round(f * 1.41), 200)
    }
    if (anxiety > 30) {
        heartbeatCounter++
        if (heartbeatCounter >= Math.max(3, 12 - Math.floor(anxiety / 10))) {
            heartbeatCounter = 0
            tone(70, 60)
        }
    }
})

// ---------- screen: menu and HUD ----------
scene.createRenderable(100, function (target: Image, camera: scene.Camera) {
    if (state == "menu") {
        target.fill(15)
        target.print("THE WAY HOME", 44, 22, 9)
        for (let i = 0; i < menuCount(); i++) {
            const sel = i == menuIndex
            target.print((sel ? "> " : "  ") + menuLabel(i), 12, 42 + i * 11, sel ? 5 : 1)
        }
        target.print("UP/DOWN, then A", 35, 110, 11)
        return
    }
    if (state != "play") return

    // shopping list (top left): hard to read when overwhelmed
    let longest = 4
    for (const n of itemNames) longest = Math.max(longest, n.length + 2)
    const jitter = anxiety > 70 && !headphones ? 2 : 0
    target.fillRect(0, 0, longest * 6 + 6, 12 + itemNames.length * 8, 15)
    target.print("LIST", 3, 2, 5)
    for (let i = 0; i < itemNames.length; i++) {
        if (jitter > 0 && Math.percentChance(15)) continue
        target.print((collected[i] ? "x " : "- ") + itemNames[i],
            3 + randint(-jitter, jitter), 11 + i * 8 + randint(-jitter, jitter), collected[i] ? 7 : 1)
    }

    // anxiety bar (top right)
    const col = anxiety < 40 ? 7 : (anxiety < 70 ? 5 : 2)
    target.fillRect(96, 0, 64, 17, 15)
    target.print("ANXIETY", 100, 1, col)
    target.drawRect(100, 10, 57, 5, 1)
    target.fillRect(101, 11, Math.floor(55 * anxiety / 100), 3, col)
    if (headphones) {
        target.fillRect(96, 17, 64, 10, 15)
        target.print("phones " + Math.round(battery) + "%", 98, 18, 7)
    }

    // goal reminder and station announcements (bottom)
    const b = People.banner()
    if (b != "") {
        target.fillRect(0, 106, 160, 14, 15)
        target.print(b, Math.max(2, 80 - b.length * 3), 109, 5)
    } else if (allCollected()) {
        const msg = "Go to " + Levels.exitName(level)
        target.fillRect(0, 108, msg.length * 6 + 6, 12, 15)
        target.print(msg, 3, 110, 5)
    }
})