// =====================================================================
//  map.ts  —  tiles, building a level's tilemap, and map helpers
// ---------------------------------------------------------------------
//  Every level is a list of text rows (see levels.ts). One letter = one
//  16x16 tile:
//   .  shop floor        #  wall            S  shelf          F  freezer
//   C  counter           L  flickering light Q  CALM SPACE     E  goal
//   p  produce table     w  water           r  road           h  road centre line
//   z  crosswalk         =  pavement        g  grass          f  flowers / sand
//   T  tree / plant      B  building        R  train tracks   P  platform
//   y  platform edge     m  stall / machine k  construction   c  carpet
//   D  door              x  mailboxes
//
//  IMPORTANT: MakeCode runs main.ts FIRST, so nothing in this namespace
//  gets a value at the top level. build() sets everything up.
// =====================================================================
namespace StoreMap {
    export let WIDTH: number
    export let HEIGHT: number
    let rows: string[]
    let tileset: Image[]
    let lightCols: number[]
    let lightRows: number[]
    let lightOn: boolean[]
    let lightChanged: boolean[]
    let dist: number[]
    let reach: boolean[]

    /** Tileset order: index in this string = tile index. "_" = empty, "l" = light off. */
    function order(): string {
        return "_.#SFCLlQEpwrhz=gfTBRPymkcDx"
    }

    export function isSolidChar(ch: string): boolean {
        return "#SFCpTBwRmkDx".indexOf(ch) >= 0
    }

    function tileArt(ch: string): Image {
        switch (ch) {
            case ".": return img`
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                b b b b b b b b b b b b b b b b
            `
            case "#": return img`
                b b b b b b b b b b b b b b b b
                c c c f c c c c c c c f c c c c
                c c c f c c c c c c c f c c c c
                c c c f c c c c c c c f c c c c
                c c c f c c c c c c c f c c c c
                f f f f f f f f f f f f f f f f
                c c c f c c c c c c c f c c c c
                c c c f c c c c c c c f c c c c
                c c c f c c c c c c c f c c c c
                c c c f c c c c c c c f c c c c
                f f f f f f f f f f f f f f f f
                c c c f c c c c c c c f c c c c
                c c c f c c c c c c c f c c c c
                c c c f c c c c c c c f c c c c
                c c c f c c c c c c c f c c c c
                f f f f f f f f f f f f f f f f
            `
            case "S": return img`
                e e e e e e e e e e e e e e e e
                e 2 e 5 e 7 e 8 e 4 e a e 3 e e
                e 2 2 5 5 7 7 8 8 4 4 a a 3 3 e
                e 2 2 5 5 7 7 8 8 4 4 a a 3 3 e
                e 2 2 5 5 7 7 8 8 4 4 a a 3 3 e
                e e e e e e e e e e e e e e e e
                e 8 e 4 e a e 3 e 6 e 9 e 2 e e
                e 8 8 4 4 a a 3 3 6 6 9 9 2 2 e
                e 8 8 4 4 a a 3 3 6 6 9 9 2 2 e
                e 8 8 4 4 a a 3 3 6 6 9 9 2 2 e
                e e e e e e e e e e e e e e e e
                e 3 e 6 e 9 e 2 e 5 e 7 e 8 e e
                e 3 3 6 6 9 9 2 2 5 5 7 7 8 8 e
                e 3 3 6 6 9 9 2 2 5 5 7 7 8 8 e
                e 3 3 6 6 9 9 2 2 5 5 7 7 8 8 e
                e e e e e e e e e e e e e e e e
            `
            case "F": return img`
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 1 1 9 9 9 9 9 9 9 9 9 9 9 9 8
                8 9 1 1 9 9 9 9 9 9 9 9 9 9 9 8
                8 9 9 1 1 9 9 9 9 9 9 9 9 9 9 8
                8 9 9 9 1 1 9 9 9 9 9 9 9 9 9 8
                8 9 9 9 9 1 1 9 9 9 9 9 9 9 9 8
                8 9 9 9 9 9 1 1 9 9 9 9 9 9 9 8
                8 9 9 9 9 9 9 1 1 9 9 9 9 9 9 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 1 1 9 9 9 9 9 9 1 1 9 9 9 9 8
                8 9 1 1 9 9 9 9 9 9 1 1 9 9 9 8
                8 9 9 1 1 9 9 9 9 9 9 1 1 9 9 8
                8 9 9 9 1 1 9 9 9 9 9 9 1 1 9 8
                8 9 9 9 9 1 1 9 9 9 9 9 9 1 1 8
                8 9 9 9 9 9 1 1 9 9 9 9 9 9 1 8
                8 f f f f f f f f f f f f f f 8
            `
            case "C": return img`
                c c c c c c c c c c c c c c c c
                c b b b b b b b b b b b b b b c
                c b b b b b b b b b b b b b b c
                c b b b b b b b b b b b b b b c
                c f f f f f f f f f f f f f f c
                c c b b c b b c b b c b b c b c
                c b b c b b c b b c b b c b b c
                c b c b b c b b c b b c b b c c
                c c b b c b b c b b c b b c b c
                c f f f f f f f f f f f f f f c
                c b b b b b b b b b b b b b b c
                c b b b b b b b b b b b b b b c
                c b b b b b b b b b b b b b b c
                c b b b b b b b b b b b b b b c
                c b b b b b b b b b b b b b b c
                c c c c c c c c c c c c c c c c
            `
            case "L": return img`
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d 5 5 5 5 5 5 5 5 5 5 5 5 d b
                d d 5 1 1 1 1 1 1 1 1 1 1 5 d b
                d d 5 1 1 1 1 1 1 1 1 1 1 5 d b
                d d 5 1 1 1 1 1 1 1 1 1 1 5 d b
                d d 5 1 1 1 1 1 1 1 1 1 1 5 d b
                d d 5 5 5 5 5 5 5 5 5 5 5 5 d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                b b b b b b b b b b b b b b b b
            `
            case "l": return img`
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d c c c c c c c c c c c c d b
                d d c b b b b b b b b b b c d b
                d d c b b b b b b b b b b c d b
                d d c b b b b b b b b b b c d b
                d d c b b b b b b b b b b c d b
                d d c c c c c c c c c c c c d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                d d d d d d d d d d d d d d d b
                b b b b b b b b b b b b b b b b
            `
            case "Q": return img`
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                6 6 6 6 9 6 6 6 6 6 6 9 6 6 6 8
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                6 6 6 6 6 6 6 9 6 6 6 6 6 6 6 8
                6 6 6 6 6 6 6 6 9 6 6 6 6 6 6 8
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                6 6 6 6 9 6 6 6 6 6 6 9 6 6 6 8
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
            `
            case "E": return img`
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 6
                6 7 7 7 7 7 7 7 7 7 7 7 7 7 7 6
                6 7 7 7 7 7 7 7 7 7 7 7 7 7 7 6
                6 7 7 7 7 7 7 7 1 1 7 7 7 7 7 6
                6 7 7 7 7 7 7 7 1 1 7 7 7 7 7 6
                6 7 7 7 7 7 7 7 1 1 7 7 7 7 7 6
                6 7 7 7 7 7 7 7 1 1 7 7 7 7 7 6
                6 7 7 7 7 7 1 1 1 1 1 1 7 7 7 6
                6 7 7 7 7 7 7 1 1 1 1 7 7 7 7 6
                6 7 7 7 7 7 7 7 1 1 7 7 7 7 7 6
                6 7 7 7 7 7 7 7 7 7 7 7 7 7 7 6
                6 7 7 7 7 7 7 7 7 7 7 7 7 7 7 6
                6 7 7 7 7 7 7 7 7 7 7 7 7 7 7 6
                6 7 7 7 7 7 7 7 7 7 7 7 7 7 7 6
                6 7 7 7 7 7 7 7 7 7 7 7 7 7 7 6
                6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 6
            `
            case "p": return img`
                e e e e e e e e e e e e e e e e
                e 7 7 6 7 7 7 6 7 7 7 6 7 7 7 e
                e 7 6 7 7 7 6 7 7 7 6 7 7 7 6 e
                e 6 7 2 2 6 7 7 5 5 7 7 7 6 7 e
                e 7 7 2 2 7 7 7 6 5 7 7 4 7 7 e
                e 7 7 6 7 7 7 6 7 7 7 4 4 7 7 e
                e 7 6 7 7 7 6 7 7 7 6 7 7 7 6 e
                e 6 7 7 7 6 7 7 7 6 7 7 7 6 7 e
                e 7 7 7 6 7 7 7 6 7 7 7 6 7 7 e
                e 7 7 6 2 2 7 6 7 4 4 6 7 7 7 e
                e 7 6 7 7 2 6 7 7 7 4 7 7 7 6 e
                e 6 7 7 7 6 7 7 7 6 7 7 5 5 7 e
                e 7 7 5 6 7 7 2 2 7 7 7 6 7 7 e
                e 7 7 6 7 7 7 6 7 7 7 6 7 7 7 e
                e 7 6 7 7 7 6 7 7 7 6 7 7 7 6 e
                e e e e e e e e e e e e e e e e
            `
            case "w": return img`
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 9 9 9 8 8 8 8 8 9 9 9 8 8 8 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 8 8 8 9 9 9 8 8 8 8 8 9 9 9 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                9 9 8 8 8 8 8 9 9 9 8 8 8 8 8 9
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
                8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8
            `
            case "r": return img`
                f c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c f c c c c
                c c c c c f c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c f c c c c c
                c c c c f c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c f
                c c c c c c c c c f c c c c c c
                c c c f c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
            `
            case "h": return img`
                5 5 5 5 5 c c c 5 5 5 5 5 c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c f c c c c
                c c c c c f c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c f c c c c c
                c c c c f c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c f
                c c c c c c c c c f c c c c c c
                c c c f c c c c c c c c c c c c
                5 5 5 5 5 c c c 5 5 5 5 5 c c c
            `
            case "z": return img`
                c c c c c c c c c c c c c c c c
                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c
                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c
                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c
                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c
                c c c c c c c c c c c c c c c c
                c c c c c c c c c c c c c c c c
                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c
                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c
                c c c c c c c c c c c c c c c c
            `
            case "=": return img`
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                c c c c c c c c c c c c c c c c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                b b b b b b b c b b b b b b b c
                c c c c c c c c c c c c c c c c
            `
            case "g": return img`
                6 7 7 7 7 7 7 7 7 7 7 6 7 7 7 7
                7 7 7 7 7 7 6 7 7 7 7 7 7 7 7 7
                7 6 7 7 7 7 7 7 7 7 7 7 6 7 7 7
                7 7 7 7 7 7 7 6 7 7 7 7 7 7 7 7
                7 7 6 7 7 7 7 7 7 7 7 7 7 6 7 7
                7 7 7 7 7 7 7 7 6 7 7 7 7 7 7 7
                7 7 7 6 7 7 7 7 7 7 7 7 7 7 6 7
                7 7 7 7 7 7 7 7 7 6 7 7 7 7 7 7
                7 7 7 7 6 7 7 7 7 7 7 7 7 7 7 6
                7 7 7 7 7 7 7 7 7 7 6 7 7 7 7 7
                7 7 7 7 7 6 7 7 7 7 7 7 7 7 7 7
                6 7 7 7 7 7 7 7 7 7 7 6 7 7 7 7
                7 7 7 7 7 7 6 7 7 7 7 7 7 7 7 7
                7 6 7 7 7 7 7 7 7 7 7 7 6 7 7 7
                7 7 7 7 7 7 7 6 7 7 7 7 7 7 7 7
                7 7 6 7 7 7 7 7 7 7 7 7 7 6 7 7
            `
            case "f": return img`
                3 7 7 7 7 7 7 7 7 5 7 6 7 7 7 7
                7 7 7 7 5 7 6 7 7 7 7 7 7 1 7 7
                7 6 7 7 7 7 7 7 1 7 7 7 6 7 7 7
                7 7 7 1 7 7 7 6 7 7 7 7 2 7 7 7
                7 7 6 7 7 7 7 2 7 7 7 7 7 6 7 7
                7 7 2 7 7 7 7 7 6 7 7 3 7 7 7 7
                7 7 7 6 7 7 3 7 7 7 7 7 7 7 6 5
                7 3 7 7 7 7 7 7 7 6 5 7 7 7 7 7
                7 7 7 7 6 5 7 7 7 7 7 7 7 7 1 6
                5 7 7 7 7 7 7 7 7 1 6 7 7 7 7 7
                7 7 7 7 1 6 7 7 7 7 7 7 7 2 7 7
                6 7 7 7 7 7 7 7 2 7 7 6 7 7 7 7
                7 7 7 2 7 7 6 7 7 7 7 7 3 7 7 7
                7 6 7 7 7 7 7 3 7 7 7 7 6 7 7 7
                7 7 3 7 7 7 7 6 7 7 7 5 7 7 7 7
                7 7 6 7 7 7 5 7 7 7 7 7 7 6 7 1
            `
            case "T": return img`
                6 7 7 7 7 7 7 f f 7 7 6 7 7 7 7
                7 7 7 7 f f 6 6 6 6 f f 7 7 7 7
                7 6 7 f 6 6 6 6 6 6 6 6 f 7 7 7
                7 7 f 6 6 7 7 6 7 7 7 6 6 f 7 7
                7 7 f 6 7 7 6 7 7 7 7 6 6 f 7 7
                7 7 6 6 7 6 7 7 7 7 6 7 6 6 7 7
                7 f 6 6 6 7 7 7 7 6 7 7 6 6 f 7
                7 f 6 6 7 7 7 7 6 7 7 7 6 6 f 7
                7 7 6 6 7 7 7 6 7 7 7 7 6 6 7 6
                7 7 f 6 7 7 6 7 7 7 7 6 6 f 7 7
                7 7 f 6 6 6 7 7 7 7 6 6 6 f 7 7
                6 7 7 f 6 6 e e e f 6 6 f 7 7 7
                7 7 7 7 f f e e e f f f 7 7 7 7
                7 6 7 7 7 7 e e e f 7 7 6 7 7 7
                7 7 7 7 7 7 e e e f 7 7 7 7 7 7
                7 7 6 7 7 7 e e e f 7 7 7 6 7 7
            `
            case "B": return img`
                e e e e e e e e d e e e e e e e
                e e e e e e e e d e e e e e e e
                e e e e e e e e d e e e e e e e
                d d f f f f f d d f f f f f d d
                d e 9 9 9 9 9 e e 9 9 9 9 9 e e
                d e 9 9 9 9 9 e e 9 9 9 9 9 e e
                d e 9 9 9 9 9 e e 9 9 9 9 9 e e
                d d 9 9 9 9 9 d d 9 9 9 9 9 d d
                e e e e e e e e d e e e e e e e
                e e e e e e e e d e e e e e e e
                e e e e e e e e d e e e e e e e
                d d d d d d d d d d d d d d d d
                d e e e e e e e e e e e e e e e
                d e e e e e e e e e e e e e e e
                d e e e e e e e e e e e e e e e
                d d d d d d d d d d d d d d d d
            `
            case "R": return img`
                b e c b c c e c c b c e b c c b
                c e b c c b e c b c c e c c b c
                c e c c b c e b c c b e c b c c
                b e c b c c e c c b c e b c c b
                1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
                b b b b b b b b b b b b b b b b
                b e c b c c e c c b c e b c c b
                c e b c c b e c b c c e c c b c
                c e c c b c e b c c b e c b c c
                b e c b c c e c c b c e b c c b
                c e b c c b e c b c c e c c b c
                1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
                b b b b b b b b b b b b b b b b
                c e b c c b e c b c c e c c b c
                c e c c b c e b c c b e c b c c
                b e c b c c e c c b c e b c c b
            `
            case "P": return img`
                b d d d d d d d d d d d d d d c
                d d d d d d d d d b d d d d d c
                d b d d d d d d d d d d d d d c
                d d d d d d d d d d b d d d d c
                d d b d d d d d d d d d d d d c
                d d d d d d d d d d d b d d d c
                d d d b d d d d d d d d d d d c
                d d d d d d d d d d d d b d d c
                d d d d b d d d d d d d d d d c
                d d d d d d d d d d d d d b d c
                d d d d d b d d d d d d d d d c
                d d d d d d d d d d d d d d b c
                d d d d d d b d d d d d d d d c
                d d d d d d d d d d d d d d d b
                d d d d d d d b d d d d d d d c
                c c c c c c c c c c c c c c c c
            `
            case "y": return img`
                b d d d d d d d d d d d d d d d
                d d d d d d d d d b d d d d d d
                d b d d d d d d d d d d d d d d
                d d d d d d d d d d b d d d d d
                d d b d d d d d d d d d d d d d
                d d d d d d d d d d d b d d d d
                d d d b d d d d d d d d d d d d
                d d d d d d d d d d d d b d d d
                d d d d b d d d d d d d d d d d
                d d d d d d d d d d d d d b d d
                d d d d d b d d d d d d d d d d
                5 5 f f 5 5 f f 5 5 f f 5 5 f f
                5 5 f f 5 5 f f 5 5 f f 5 5 f f
                5 5 f f 5 5 f f 5 5 f f 5 5 f f
                5 5 f f 5 5 f f 5 5 f f 5 5 f f
                5 5 f f 5 5 f f 5 5 f f 5 5 f f
            `
            case "m": return img`
                2 2 2 1 1 1 2 2 2 1 1 1 2 2 2 1
                2 2 2 1 1 1 2 2 2 1 1 1 2 2 2 1
                2 2 2 1 1 1 2 2 2 1 1 1 2 2 2 1
                2 2 2 1 1 1 2 2 2 1 1 1 2 2 2 1
                2 2 2 1 1 1 2 2 2 1 1 1 2 2 2 1
                2 2 2 1 1 1 2 2 2 1 1 1 2 2 2 1
                2 2 2 1 1 1 2 2 2 1 1 1 2 2 2 1
                f f f f f f f f f f f f f f f f
                4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4
                e e e e e e e e e e e e e e e e
                e e e e e e e e e e e e e e e e
                e e e e e e e e e e e e e e e e
                e e e e e e e e e e e e e e e e
                c f f c c c c c c c c c c f f c
                c f f c c c c c c c c c c f f c
                c f f c c c c c c c c c c f f c
            `
            case "k": return img`
                4 4 4 f f f 4 4 4 f f f 4 4 4 f
                4 4 f f f 4 4 4 f f f 4 4 4 f f
                4 f f f 4 4 4 f f f 4 4 4 f f f
                f f f 4 4 4 f f f 4 4 4 f f f 4
                f f 4 4 4 f f f 4 4 4 f f f 4 4
                f 4 4 4 f f f 4 4 4 f f f 4 4 4
                f 5 5 5 5 f 5 5 5 5 f 5 5 5 5 f
                f 5 5 5 5 f 5 5 5 5 f 5 5 5 5 f
                f 5 5 5 5 f 5 5 5 5 f 5 5 5 5 f
                f 5 5 5 5 f 5 5 5 5 f 5 5 5 5 f
                f f 4 4 4 f f f 4 4 4 f f f 4 4
                f 4 4 4 f f f 4 4 4 f f f 4 4 4
                4 4 4 f f f 4 4 4 f f f 4 4 4 f
                4 4 f f f 4 4 4 f f f 4 4 4 f f
                4 f f f 4 4 4 f f f 4 4 4 f f f
                f f f 4 4 4 f f f 4 4 4 f f f 4
            `
            case "c": return img`
                a a a a a a a b b a a a a a a a
                a a a a a a b a a b a a a a a a
                a a a a a b a a a a b a a a a a
                a a a a b a a a a a a b a a a a
                a a a b a a a a a a a a b a a a
                a a b a a a a a a a a a a b a a
                a b a a a a a a a a a a a a b a
                b a a a a a a a a a a a a a a b
                b a a a a a a a a a a a a a a b
                a b a a a a a a a a a a a a b a
                a a b a a a a a a a a a a b a a
                a a a b a a a a a a a a b a a a
                a a a a b a a a a a a b a a a a
                a a a a a b a a a a b a a a a a
                a a a a a a b a a b a a a a a a
                a a a a a a a b b a a a a a a a
            `
            case "D": return img`
                f f f f f f f f f f f f f f f f
                f e e e e e e e e e e e e e e f
                f e e e e e e e e e e e e e e f
                f e e e e e e e e e e e e e e f
                f e e e e e e e e e e e e e e f
                f e e e e e e e e e e e e e e f
                f e e e e e e e e e e e e e e f
                f e e 4 e e e e e e e e 4 e e f
                f e e e e e e e e e e e 5 e e f
                f e e e e e e e e e e e 5 e e f
                f e e e e e e e e e e e e e e f
                f e e e e e e e e e e e e e e f
                f e e e e e e e e e e e e e e f
                f e e 4 e e e e e e e e 4 e e f
                f e e e e e e e e e e e e e e f
                f c c c c c c c c c c c c c c f
            `
            case "x": return img`
                f f f f f f f f f f f f f f f f
                f b b b b f b b b b f b b b b f
                f b c c b f b c c b f b c c b f
                f b b b b f b b b b f b b b b f
                f b b b b f b b b b f b b b b f
                f f f f f f f f f f f f f f f f
                f b b b b f b b b b f b b b b f
                f b c c b f b c c b f b c c b f
                f b b b b f b b b b f b b b b f
                f b b b b f b b b b f b b b b f
                f f f f f f f f f f f f f f f f
                f b b b b f b b b b f b b b b f
                f b c c b f b c c b f b c c b f
                f b b b b f b b b b f b b b b f
                f b b b b f b b b b f b b b b f
                f f f f f f f f f f f f f f f f
            `
        }
        return image.create(16, 16)
    }

    /** Builds a level from its text rows and makes it the current tilemap. */
    export function build(layout: string[]) {
        rows = layout
        HEIGHT = rows.length
        WIDTH = rows[0].length
        const ord = order()
        tileset = []
        for (let i = 0; i < ord.length; i++) {
            tileset.push(i == 0 ? image.create(16, 16) : tileArt(ord.charAt(i)))
        }
        lightCols = []
        lightRows = []
        lightOn = []
        lightChanged = []

        const data = control.createBuffer(4 + WIDTH * HEIGHT)
        data.setNumber(NumberFormat.UInt16LE, 0, WIDTH)
        data.setNumber(NumberFormat.UInt16LE, 2, HEIGHT)
        const walls = image.create(WIDTH, HEIGHT)
        for (let r = 0; r < HEIGHT; r++) {
            for (let c = 0; c < WIDTH; c++) {
                const ch = rows[r].charAt(c)
                const idx = ord.indexOf(ch)
                data.setUint8(4 + r * WIDTH + c, idx < 0 ? 1 : idx)
                if (isSolidChar(ch)) walls.setPixel(c, r, 2)
                if (ch == "L") {
                    lightCols.push(c)
                    lightRows.push(r)
                    lightOn.push(true)
                    lightChanged.push(false)
                }
            }
        }
        tiles.setCurrentTilemap(tiles.createTilemap(data, walls, tileset, TileScale.Sixteen))
    }

    /** Layout letter at a tile column/row ("#" outside the map). */
    export function charAt(col: number, row: number): string {
        if (col < 0 || row < 0 || col >= WIDTH || row >= HEIGHT) return "#"
        return rows[row].charAt(col)
    }

    export function charAtPixel(x: number, y: number): string {
        return charAt(Math.floor(x / 16), Math.floor(y / 16))
    }

    export function isSolidPixel(x: number, y: number): boolean {
        return isSolidChar(charAtPixel(x, y))
    }

    /** Every goal ("E") tile, as [col0, row0, col1, row1, ...]. */
    export function exitTiles(): number[] {
        const out: number[] = []
        for (let r = 0; r < HEIGHT; r++)
            for (let c = 0; c < WIDTH; c++)
                if (rows[r].charAt(c) == "E") { out.push(c); out.push(r) }
        return out
    }

    // ---------- flickering lights ----------
    export function tickLights(chance: number) {
        const onIdx = order().indexOf("L")
        const offIdx = order().indexOf("l")
        for (let i = 0; i < lightOn.length; i++) {
            lightChanged[i] = false
            if (Math.percentChance(chance)) {
                lightOn[i] = !lightOn[i]
                lightChanged[i] = true
                tiles.setTileAt(tiles.getTileLocation(lightCols[i], lightRows[i]),
                    lightOn[i] ? tileset[onIdx] : tileset[offIdx])
            }
        }
    }

    export function flickersNear(x: number, y: number, range: number): number {
        let n = 0
        for (let i = 0; i < lightOn.length; i++) {
            if (!lightChanged[i]) continue
            const dx = lightCols[i] * 16 + 8 - x
            const dy = lightRows[i] * 16 + 8 - y
            if (dx * dx + dy * dy <= range * range) n++
        }
        return n
    }

    // ---------- noisy tiles ----------
    function beep(freq: number, ms: number) {
        music.play(music.tonePlayable(freq, ms), music.PlaybackMode.InBackground)
    }

    /** Sensory input from the tiles around (x, y) this 100 ms tick. */
    export function tileNoise(x: number, y: number): number {
        const pc = Math.floor(x / 16)
        const pr = Math.floor(y / 16)
        let noise = 0
        let jack = false
        let tv = false
        for (let r = pr - 5; r <= pr + 5; r++) {
            for (let c = pc - 5; c <= pc + 5; c++) {
                const ch = charAt(c, r)
                const d = Math.max(Math.abs(c - pc), Math.abs(r - pr))
                if (ch == "F" && d <= 2) noise += 0.04                 // freezer hum
                else if (ch == "k") { noise += 0.03 * (6 - d); jack = true }  // construction
                else if (ch == "D" && d <= 2) tv = true                 // TV behind a door
            }
        }
        if (jack && Math.percentChance(35)) beep(randint(90, 140), 60)
        if (tv && Math.percentChance(25)) { noise += 0.5; beep(randint(200, 700), 90) }
        const here = charAtPixel(x, y)
        if (here == "r" || here == "h") noise += 0.15                   // standing in traffic
        return noise
    }

    // ---------- guide arrow (shortest walking route, crosswalks only) ----------
    function routeOk(ch: string): boolean {
        return !isSolidChar(ch) && ch != "r" && ch != "h"
    }

    /** Distance field from the given target tiles. Call when targets change. */
    export function computeFlow(cols: number[], rws: number[]) {
        dist = []
        for (let i = 0; i < WIDTH * HEIGHT; i++) dist.push(-1)
        const q: number[] = []
        for (let i = 0; i < cols.length; i++) {
            const idx = rws[i] * WIDTH + cols[i]
            dist[idx] = 0
            q.push(idx)
        }
        let head = 0
        while (head < q.length) {
            const cur = q[head++]
            const c = cur % WIDTH
            const r = Math.floor(cur / WIDTH)
            for (let k = 0; k < 4; k++) {
                const nc = c + (k == 0 ? 1 : k == 1 ? -1 : 0)
                const nr = r + (k == 2 ? 1 : k == 3 ? -1 : 0)
                if (nc < 0 || nr < 0 || nc >= WIDTH || nr >= HEIGHT) continue
                const ni = nr * WIDTH + nc
                if (dist[ni] >= 0 || !routeOk(rows[nr].charAt(nc))) continue
                dist[ni] = dist[cur] + 1
                q.push(ni)
            }
        }
    }

    /**
     * Follows the route `steps` tiles ahead of (x, y) and returns that
     * point as [x, y] in pixels, or [] if (x, y) is off the route.
     */
    export function guidePoint(x: number, y: number, steps: number): number[] {
        let c = Math.floor(x / 16)
        let r = Math.floor(y / 16)
        if (c < 0 || r < 0 || c >= WIDTH || r >= HEIGHT) return []
        if (dist[r * WIDTH + c] < 0) return []
        for (let s = 0; s < steps; s++) {
            const here = dist[r * WIDTH + c]
            if (here == 0) break
            let best = here
            let bc = c
            let br = r
            for (let k = 0; k < 4; k++) {
                const nc = c + (k == 0 ? 1 : k == 1 ? -1 : 0)
                const nr = r + (k == 2 ? 1 : k == 3 ? -1 : 0)
                if (nc < 0 || nr < 0 || nc >= WIDTH || nr >= HEIGHT) continue
                const d = dist[nr * WIDTH + nc]
                if (d >= 0 && d < best) { best = d; bc = nc; br = nr }
            }
            c = bc
            r = br
        }
        return [c * 16 + 8, r * 16 + 8]
    }

    // ---------- random placement ----------
    function computeReach(sc: number, sr: number) {
        reach = []
        for (let i = 0; i < WIDTH * HEIGHT; i++) reach.push(false)
        const q: number[] = [sr * WIDTH + sc]
        reach[q[0]] = true
        let head = 0
        while (head < q.length) {
            const cur = q[head++]
            const c = cur % WIDTH
            const r = Math.floor(cur / WIDTH)
            for (let k = 0; k < 4; k++) {
                const nc = c + (k == 0 ? 1 : k == 1 ? -1 : 0)
                const nr = r + (k == 2 ? 1 : k == 3 ? -1 : 0)
                if (nc < 0 || nr < 0 || nc >= WIDTH || nr >= HEIGHT) continue
                const ni = nr * WIDTH + nc
                if (reach[ni] || !routeOk(rows[nr].charAt(nc))) continue
                reach[ni] = true
                q.push(ni)
            }
        }
    }

    /**
     * Picks `count` random reachable tiles whose letter is in `allowed`,
     * at least `fromStart` tiles from (sc, sr) and `between` tiles apart.
     */
    export function randomSpots(count: number, sc: number, sr: number, allowed: string,
        fromStart: number, between: number): tiles.Location[] {
        computeReach(sc, sr)
        const cand: number[] = []
        for (let i = 0; i < WIDTH * HEIGHT; i++) {
            if (reach[i] && allowed.indexOf(rows[Math.floor(i / WIDTH)].charAt(i % WIDTH)) >= 0) cand.push(i)
        }
        const picked: number[] = []
        let tries = 0
        while (picked.length < count && cand.length > 0) {
            tries++
            if (tries % 200 == 0) { fromStart = Math.floor(fromStart / 2); between = Math.floor(between / 2) }
            const i = cand[randint(0, cand.length - 1)]
            const c = i % WIDTH
            const r = Math.floor(i / WIDTH)
            if (Math.abs(c - sc) + Math.abs(r - sr) < fromStart) continue
            let ok = true
            for (const p of picked) {
                if (Math.abs(p % WIDTH - c) + Math.abs(Math.floor(p / WIDTH) - r) < between) ok = false
            }
            if (ok) picked.push(i)
        }
        const out: tiles.Location[] = []
        for (const p of picked) out.push(tiles.getTileLocation(p % WIDTH, Math.floor(p / WIDTH)))
        return out
    }
}