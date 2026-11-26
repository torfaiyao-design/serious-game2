// =====================================================================
//  levels.ts  —  the story "The Way Home": 5 levels, their maps,
//  shopping lists and story text. Edit the letters to change a map
//  (see the key at the top of map.ts). Every row must stay the same length.
// =====================================================================
namespace Levels {
    export function count(): number {
        return 5
    }

    export function name(i: number): string {
        if (i == 0) return "Grocery Store"
        if (i == 1) return "Busy Street"
        if (i == 2) return "Train Station"
        if (i == 3) return "The Park"
        return "Your Building"
    }

    export function layout(i: number): string[] {
        if (i == 0) return [
            "##################################################",
            "#FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF#",
            "#................................................#",
            "#.....L...................................QQQQQQQ#",
            "#..............SS....SS....SS....SS.....SSQQQQQQQ#",
            "#..ppp..ppp....SS....SS....SS....SS.....SSQQQQQQQ#",
            "#..ppp..ppp....SS.L..SS.L..SS.L..SS.L...SSQQQQQQQ#",
            "#..............SS....SS....SS....SS.....SSQQQQQQQ#",
            "#..............SS....SS....SS....SS.....SSQQQQQQQ#",
            "#..ppp..ppp....SS....SS....SS....SS.....SSQQQQQQQ#",
            "#..ppp..ppp.............................SSQQQQQQQ#",
            "#...........L...........................SSQQQQQQQ#",
            "#..............SS....SS....SS....SS.....SSQQQQQQQ#",
            "#..ppp..ppp....SS....SS....SS....SS.....SSQQQQQQQ#",
            "#..ppp..ppp....SS.L..SS.L..SS.L..SS.L...SSQQQQQQQ#",
            "#..............SS....SS....SS....SS.....SSQQQQQQQ#",
            "#..............SS....SS....SS....SS..............#",
            "#..............SS....SS....SS....SS..............#",
            "#............................................L...#",
            "#.......................L........................#",
            "#................................................#",
            "#.......CCCC....CCCC..........CCCC....CCCC.......#",
            "#.......CCCC....CCCC..........CCCC....CCCC.......#",
            "#................................................#",
            "#...........L.......................L............#",
            "#QQQQ............................................#",
            "#QQQQ..............T..........T..................#",
            "#QQQQ.................EEEEEE.....................#",
            "#QQQQ.................EEEEEE.....................#",
            "##################################################"
        ]
        if (i == 1) return [
            "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "B=====T===========T=====kkkkkkkk======T===========T===EEEE=B",
            "B=======================kkkkkkkk======================EEEE=B",
            "B==========================================================B",
            "B==========================================================B",
            "BrrrrrrrrrrrrrzzzrrrrrrrrrrrrrrrrrrrrrrrrrrzzzrrrrrrrrrrrrrB",
            "BrrrrrrrrrrrrrzzzrrrrrrrrrrrrrrrrrrrrrrrrrrzzzrrrrrrrrrrrrrB",
            "BrrrrrrrrrrrrrzzzrrrrrrrrrrrrrrrrrrrrrrrrrrzzzrrrrrrrrrrrrrB",
            "BhhhhhhhhhhhhhzzzhhhhhhhhhhhhhhhhhhhhhhhhhhzzzhhhhhhhhhhhhhB",
            "BrrrrrrrrrrrrrzzzrrrrrrrrrrrrrrrrrrrrrrrrrrzzzrrrrrrrrrrrrrB",
            "BrrrrrrrrrrrrrzzzrrrrrrrrrrrrrrrrrrrrrrrrrrzzzrrrrrrrrrrrrrB",
            "BrrrrrrrrrrrrrzzzrrrrrrrrrrrrrrrrrrrrrrrrrrzzzrrrrrrrrrrrrrB",
            "BrrrrrrrrrrrrrzzzrrrrrrrrrrrrrrrrrrrrrrrrrrzzzrrrrrrrrrrrrrB",
            "B==========================================================B",
            "B=========================mmmm===mmmm===========mmmm=======B",
            "B=========================mmmm===mmmm===========mmmm=======B",
            "B==========================================================B",
            "B==========================================================B",
            "BTgggggggggBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BggQQQQQgggBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BggQQQQQgggBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BggQQQQQgggBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BgggggggggTBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
            "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB"
        ]
        if (i == 2) return [
            "##################################################",
            "#====mm==mm==mm====CCCCCCCCC=========#QQQQQQQQQQQ#",
            "#====mm==mm==mm====CCCCCCCCC=========#QQQQQQQQQQQ#",
            "#====================================#QQQQQQQQQQQ#",
            "#===============================L====#QQQQQQQQQQQ#",
            "#====================================#QQQQQQQQQQQ#",
            "#=========L==========================#QQQQQQQQQQQ#",
            "#====================================#####==######",
            "#================================================#",
            "#=======================L========================#",
            "#================================================#",
            "#================================================#",
            "#================================================#",
            "#CCCCCC==CCCCCCCC==CCCCCCCC==CCCCCCCC==CCCCCC==CC#",
            "#CCCCCC==CCCCCCCC==CCCCCCCC==CCCCCCCC==CCCCCC==CC#",
            "#QQQPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP#",
            "#QQQPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP#",
            "#QQQPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP#",
            "#PPPPPPPP##PPPPPPPP##PPPPPPPP##PPPPPPPP##PPPPPPPP#",
            "#PPPPPPPP##PPPPPPPP##PPPPPPPP##PPPPPPPP##PPPPPPPP#",
            "#PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP#",
            "#PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP#",
            "#PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPEEEEPP#",
            "#yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyEEEEyy#",
            "#RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR#",
            "#RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR#",
            "#RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR#",
            "#RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR#",
            "#RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR#",
            "##################################################"
        ]
        if (i == 3) return [
            "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
            "Tggggggggg==gggggggggggggggggggggggggggg==gggggggggggggT",
            "Tggggggggg==gggggggggggggggggggggggggggg==gggggggggggggT",
            "Tggggggggg==gggggggggggggggggggggggggggg==gggggggggggggT",
            "TgggTTgggg==ggggggggggwwwwwwwgggggTTgggg==ggggQQQQTTgggT",
            "TgggTTgggg==gggTTgggwwwwwwwwwwwgggTTgggg==ggggQQQQTTgggT",
            "Tggggggggg==gggTTggwwwwwwwwwwwwwgggggggg==ggggQQQQgggggT",
            "Tggggggggg==gggggggwwwwwwwwwwwwwgggggggg==gggggggggggggT",
            "Tggggggggg==gggggggwwwwwwwwwwwwwgggggggg==gggggTTggggggT",
            "TgggggTTgg==ggggggggwwwwwwwwwwwggggggggg==gggggTTggggggT",
            "TgggggTTgg==ggggggggggwwwwwwwgggggggTTgg==gggggggggggggT",
            "Tgffffgggg==ggggggggggggggggggggggggTTgg==ggffffgggggggT",
            "Tgffffgggg==gggggQQQQggggggggggggggggggg==ggffffgggggggT",
            "Tggggggggg==gggggQQQQggggggggggggggggggg==gggggggggggggT",
            "Tggggggggg==gggggggggggggggggggggggggggg==ggggggggggggEE",
            "T=====================================================EE",
            "T=====================================================EE",
            "Tggggggggg==gggggggggggggggggggggggggggg==ggggggggggggEE",
            "Tggggggggg==gggggggggggggggggggggggggggg==gggggggggggggT",
            "Tggggggggg==ggffffgggggggggggggggggggggg==gggggggggggggT",
            "Tggggggggg==ggffffggggTTggggffffffffffgg==gggggggggggggT",
            "TggggTTggg==ggggggggggTTggggffffffffffgg==gggggggggggggT",
            "TggggTTggg==ggggggggggggggggffffffffffgg==ggggTTgggggggT",
            "Tggggggggg==ggggggggggggggggffffffffffgg==ggggTTgggggggT",
            "Tggggggggg==ggggTTggggggggggffffffffffgg==gggggggggggggT",
            "TggQQQQggg==ggggTTggggggggggffffffffffgg==gggggggggggggT",
            "TggQQQQggg==ggggggggggggggggffffffffffgg==gggggggggggggT",
            "TggQQQQggg==gggggggggggggggTffffffffffgg==gggggggggTTggT",
            "Tggggggggg==gggggggggggggggTTggggggggggg==gggggggggTTggT",
            "Tggggggggg==gggggggggggggggggggggggggggg==gggggggggggggT",
            "Tggggggggg==gggggggggggggggggggggggggggg==gggggggggggggT",
            "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"
        ]
        return [
            "############################################",
            "############################################",
            "####D###D####D###D###D###D###D###D###D######",
            "##......................................EE##",
            "##....L.........L.........L.........L...EE##",
            "##......................................EE##",
            "##......................................EE##",
            "######D#....##D#D###D###D#D#####....########",
            "########....####################....########",
            "########....####################....########",
            "########.L..####################....########",
            "########....####################....########",
            "########....####################....########",
            "########....####################..L.########",
            "########....####################....########",
            "########....####################....########",
            "########....####################....########",
            "########....######DD############....########",
            "#ccccccccccccccccccccccccccccccccccc#QQQQQQ#",
            "#ccccccccccccccccccccccccccccccccccc#QQQQQQ#",
            "#ccxxcccccccccccccccccccccccccCCCCCC#QQQQQQ#",
            "#ccxxcccccccccccccccccccccccccCCCCCC#QQQQQQ#",
            "#ccxxccccccccccccccccccccccccccccccc#QQQQQQ#",
            "#ccxxccccccccccccccccccccccccccccccc#QQQQQQ#",
            "#ccccccccccccccccccccccccccccccccccccQQQQQQ#",
            "#ccccccccccccccccccccccccccccccccccccQQQQQQ#",
            "#ccccccccccccccccccccccccccccccccccccQQQQQQ#",
            "############################################"
        ]
    }

    export function startCol(i: number): number {
        if (i == 0) return 24
        if (i == 1) return 8
        if (i == 2) return 3
        if (i == 3) return 2
        return 21
    }

    export function startRow(i: number): number {
        if (i == 0) return 25
        if (i == 1) return 21
        if (i == 2) return 5
        if (i == 3) return 15
        return 25
    }

    /** What you need to collect before the goal opens up. */
    export function items(i: number): string[] {
        if (i == 0) return ["Milk", "Bread", "Apples", "Cereal"]
        if (i == 1) return ["Bus card", "Phone", "Water"]
        if (i == 2) return ["Ticket", "Snack"]
        if (i == 3) return ["Keys", "Flowers"]
        return ["Mail", "Package"]
    }

    /**
     * Constant background stress per 100 ms (music, chatter, traffic hum...).
     * Raise it to make a level harder, lower it to make it calmer.
     */
    export function backgroundStress(i: number): number {
        if (i == 0) return 0.17   // grocery store
        if (i == 1) return 0.05   // street (traffic and construction already add a lot)
        if (i == 2) return 0.21   // train station: the hardest
        if (i == 3) return 0.2    // park: the breather
        return 0.27               // your building
    }

    export function exitName(i: number): string {
        if (i == 0) return "the doors"
        if (i == 1) return "the bus stop"
        if (i == 2) return "the boarding area"
        if (i == 3) return "the park gate"
        return "your door"
    }

    export function intro(i: number): string {
        if (i == 0) return "THE WAY HOME. Grocery Store" +
            "You promised to pick up 4 things on the way home. It's rush hour. " +
            "The lights buzz. Everyone is so close." +
            "Arrows: walkB: headphones  Follow the yellow arrow. Blue floor is a calm space."
        if (i == 1) return "2. Busy Street" +
            "You dropped your bus card and phone in the rush, and you're thirsty. " +
            "Find them, then get to the bus stop." +
            "Use the crosswalks. Cars stop for you there, but they still honk."
        if (i == 2) return "3. Train Station" +
            "The bus was packed, so you're taking the train. Get a ticket and a snack, " +
            "then go to the boarding area.There is a quiet room in the top right corner."
        if (i == 3) return "4. The Park" +
            "You got off one stop early to walk through the park. It's calmer here. Mostly." +
            "Your keys fell out of your bag somewhere, and you wanted to bring flowers home. " +
            "Benches are good places to rest."
        return "5. Your Building" +
            "Almost there. Collect your mail and the package from the lobby, then find your door " +
            "at the end of the top hallway. The stairwell on the right is quiet."
    }

    export function outro(i: number): string {
        if (i == 0) return "You got everything.The doors slide open... onto an even louder street."
        if (i == 1) return "The bus pulls up. It's completely full.You decide to take the train instead."
        if (i == 2) return "You find a seat on the train. You get off one stop early. The park is the quiet way home."
        if (i == 3) return "Keys in your pocket. Your building is just past the gate."
        return "You're home."
    }

    export function itemImage(item: string): Image {
        switch (item) {
            case "Milk": return img`
                . . 1 1 1 1 . .
                . 1 1 1 1 1 1 .
                . 1 9 9 9 9 1 .
                . 1 9 1 1 9 1 .
                . 1 9 9 9 9 1 .
                . 1 1 1 1 1 1 .
                . 1 1 1 1 1 1 .
                . . . . . . . .
            `
            case "Bread": return img`
                . . . . . . . .
                . . e e e e . .
                . e 4 4 4 4 e .
                e 4 4 4 4 4 4 e
                e 4 4 4 4 4 4 e
                e 4 4 4 4 4 4 e
                . e e e e e e .
                . . . . . . . .
            `
            case "Apples": return img`
                . . . . e . . .
                . . . 7 . . . .
                . 2 2 . 2 2 . .
                2 2 2 2 2 2 2 .
                2 2 1 2 2 2 2 .
                2 2 2 2 2 2 2 .
                . 2 2 2 2 2 . .
                . . 2 . 2 . . .
            `
            case "Cereal": return img`
                . f f f f f f .
                . f 5 5 5 5 f .
                . f 2 5 5 2 f .
                . f 5 2 2 5 f .
                . f 5 5 5 5 f .
                . f 7 7 7 7 f .
                . f 7 7 7 7 f .
                . f f f f f f .
            `
            case "Bus card": return img`
                . . . . . . . .
                f f f f f f f f
                f 8 8 8 8 8 8 f
                f 8 5 5 8 8 8 f
                f 8 8 8 8 8 8 f
                f 8 1 1 1 1 8 f
                f f f f f f f f
                . . . . . . . .
            `
            case "Phone": return img`
                . f f f f f f .
                . f 9 9 9 9 f .
                . f 9 9 9 9 f .
                . f 9 9 9 9 f .
                . f 9 9 9 9 f .
                . f 9 9 9 9 f .
                . f f 1 1 f f .
                . f f f f f f .
            `
            case "Water": return img`
                . . . 8 8 . . .
                . . . 8 8 . . .
                . . 9 9 9 9 . .
                . 9 1 1 1 1 9 .
                . 9 9 9 9 9 9 .
                . 9 1 1 1 1 9 .
                . 9 9 9 9 9 9 .
                . . 9 9 9 9 . .
            `
            case "Ticket": return img`
                . . . . . . . .
                5 5 5 5 5 5 5 5
                5 f 5 f 5 f 5 5
                5 5 5 5 5 5 5 5
                5 f f 5 f f 5 5
                5 5 5 5 5 5 5 5
                5 f 5 f 5 f 5 5
                . . . . . . . .
            `
            case "Snack": return img`
                . . 2 2 2 2 . .
                . 2 5 5 5 5 2 .
                . 2 5 2 2 5 2 .
                . 2 5 5 5 5 2 .
                . 2 5 5 5 5 2 .
                . 2 5 2 2 5 2 .
                . 2 5 5 5 5 2 .
                . . 2 2 2 2 . .
            `
            case "Keys": return img`
                . . 5 5 5 . . .
                . 5 . . 5 . . .
                . 5 . . 5 . . .
                . . 5 5 5 . . .
                . . . 5 . . . .
                . . . 5 5 . . .
                . . . 5 . . . .
                . . . 5 5 . . .
            `
            case "Flowers": return img`
                . 3 . 2 . 3 . .
                3 2 3 2 3 2 . .
                . 3 . 2 . 3 . .
                . . 7 . 7 . . .
                . . 7 7 7 . . .
                . . . 7 . . . .
                . . . 7 . . . .
                . . f f f . . .
            `
            case "Mail": return img`
                f f f f f f f f
                f 1 1 1 1 f 1 f
                f 1 f 1 1 f 1 f
                f 1 1 f f 1 1 f
                f 1 1 1 1 1 1 1
                f 1 1 1 1 1 1 1
                f f f f f f f f
                . . . . . . . .
            `
            case "Package": return img`
                e e e e e e e e
                e d d e e d d e
                e e e d d e e e
                e e e d d e e e
                e e e e e e e e
                e e e d d e e e
                e e e e e e e e
                . . . . . . . .
            `
            case "Battery": return img`
                . . . f f . . .
                . f f f f f f .
                . f 7 7 7 7 f .
                . f 7 7 7 7 f .
                . f 7 7 7 7 f .
                . f 7 7 7 7 f .
                . f f f f f f .
                . . . . . . . .
            `
        }
        return image.create(8, 8)
    }
}
