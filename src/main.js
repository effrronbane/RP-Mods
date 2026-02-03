//Name:Gustavo Gutierrez
//Title:Rocket Patrol Domed
//Time:4 hours
//Mods: Smaller and faster ships(5), new title screen(3), new tile sprite (1)
// players can move after firing (1), old fire UI(1), music(1), random explosion (3),
//time add or lost(5) total (20)

let config = {
    type: Phaser.AUTO,
    width: 640,
    height: 480,
    pixelArt: true,
    scene: [ Menu, Play ]
}

let game = new Phaser.Game(config)
let borderUIsize = game.config.height / 15
let borderPadding = borderUIsize / 3
let keyFIRE, keyRESET, keyLEFT, keyRIGHT