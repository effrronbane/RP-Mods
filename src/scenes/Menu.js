class Menu extends Phaser.Scene {
    constructor() {
        super("menuScene")
    }

    preload() {
        
        this.load.audio('music', './assets/lofimus.mp3')
        this.load.image('stars', './assets/Stars-Big_1_2_PC.png')
        this.load.image('nebula', './assets/Nebula Blue.png')
        this.load.image('title', './assets/title.png')
        this.load.image('rocket', './assets/rocket.png')
        this.load.image('tinyship', './assets/tinyship.png')
        this.load.image('spaceship', './assets/spaceship.png')
        this.load.spritesheet('explosion', './assets/explosion.png', {
            frameWidth: 64,
            frameHeight: 32,
            startFrame: 0,
            endFrame: 9
        })
        this.load.audio('sfx-select', './assets/sfx-select.wav')
        this.load.audio('sfx-explosion1', './assets/sfx-explosion.wav')
        this.load.audio('sfx-explosion2', './assets/exp2.mp3')
        this.load.audio('sfx-explosion3', './assets/exp3.mp3')
        this.load.audio('sfx-explosion4', './assets/exp4.mp3')
        this.load.audio('sfx-explosion5', './assets/exp5.mp3')
        this.load.audio('sfx-shot', './assets/sfx-shot.wav')
    }

    create() {
        this.anims.create({
            key: 'explode',
            frames: this.anims.generateFrameNumbers('explosion', {start: 0, end: 9, first: 0}),
            frameRate: 30
        })

        let menuConfig = {
            fontFamily: 'Retro',
            fontSize: '28px',
            
            color: '#007b33',
            align: 'right',
            padding: {
                top: 5,
                bottom: 5,
            },
            fixedWidth: 0
        }

        this.add.image(game.config.width/2, game.config.height/2.4, 'title').setScale(4)
        this.add.text(game.config.width/2, game.config.height/1.5, "Use ←→ to move & (F) to fire", menuConfig).setOrigin(0.5)
        menuConfig.color = '#007b33'
        this.add.text(game.config.width/2, game.config.height/1.4 + borderUIsize + borderPadding, "Press ← for Novice and → for Expert", menuConfig).setOrigin(0.5)

        keyLEFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT)
        keyRIGHT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT)

    }

    update() {
        if (Phaser.Input.Keyboard.JustDown(keyLEFT)) {
            game.settings = {
                spaceshipSpeed: 3,
                tinySpeed: 5,
                gameTimer: 60000
            }
            this.sound.play('sfx-select')
            this.scene.start('playScene')
        }

        if(Phaser.Input.Keyboard.JustDown(keyRIGHT)) {
            game.settings = {
                spaceshipSpeed: 4,
                tinySpeed: 6,
                gameTimer: 45000
            }
            this.sound.play('sfx-select')
            this.scene.start('playScene')
        }
    }
}