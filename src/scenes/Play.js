class Play extends Phaser.Scene {
    constructor() {
        super('playScene')
    }

    create() {

        let theme = this.sound.add('music')
        theme.play({
            loop:true,
            volume:.2
        })
        this.stars = this.add.tileSprite(0,0,640,480,'stars')
        this.starfield = this.add.tileSprite(0, 0, 640, 480, 'nebula').setOrigin(0,0)
        this.add.rectangle(0, borderUIsize + borderPadding, game.config.width, borderUIsize * 2 , 0x00FF00).setOrigin(0,0)
        this.add.rectangle(0, 0, game.config.width, borderUIsize, 0xFFFFFF).setOrigin(0,0)
        this.add.rectangle(0, game.config.height - borderUIsize, game.config.width, borderUIsize, 0xFFFFFF).setOrigin(0,0)
        this.add.rectangle(0, 0, borderUIsize, game.config.height, 0xFFFFFF).setOrigin(0,0);
        this.add.rectangle(game.config.width - borderUIsize, 0, borderUIsize, game.config.height, 0xFFFFFF). setOrigin(0,0)
        

        this.p1Rocket = new Rocket(this, game.config.width/2, game.config.height - borderUIsize - borderPadding, 'rocket').setOrigin(0.5,0)

        this.ship01 = new Spaceship(this, game.config.width + borderUIsize*6, borderUIsize*4.5, 'spaceship', 0, 30).setOrigin(0, 0)
        this.ship02 = new Spaceship(this, game.config.width + borderUIsize*3, borderUIsize*5.5 + borderPadding*2, 'spaceship', 0, 20).setOrigin(0,0)
        this.ship03 = new Spaceship(this, game.config.width, borderUIsize*7 + borderPadding*4, 'spaceship', 0, 10).setOrigin(0,0)

        this.tship01 = new Tinyship(this, game.config.width + borderUIsize*4, borderPadding*8 + borderPadding*3, 'tinyship', 0, 45).setOrigin(0,0)
        this.tship02 = new Tinyship(this, game.config.width, borderUIsize*6 + borderPadding*4, 'tinyship', 0, 15).setOrigin(0,0)

        keyFIRE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F)
        keyRESET = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R)
        keyLEFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT)
        keyRIGHT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT)

        this.p1Score = 0

        let scoreConfig = {
            fontFamily: 'Courier',
            fontSize: '28px',
            backgroundColor: '#F3B141',
            color: '#843605',
            align: 'right',
            padding: {
                top: 5,
                bottom: 5,
            },
            fixedWidth: 100
        }

        this.time_left = game.settings.gameTimer
        this.time_bon = 50000
        this.time_pen = 200000000

        this.ui = this.add.text(borderUIsize*9, borderUIsize*2, 'FIRE', scoreConfig)
        this.scoreLeft = this.add.text(borderUIsize + borderPadding, borderUIsize + borderPadding * 2, `${this.p1Score}`, scoreConfig)
        this.gameOver = false
        
    }

    update() {

        if(this.time_left < 0) {
            this.end()
        }

        if(this.gameOver && Phaser.Input.Keyboard.JustDown(keyRESET)) {
            this.scene.restart()
        }

        if(this.gameOver && Phaser.Input.Keyboard.JustDown(keyLEFT)) {
            this.scene.start('menuScene')
        }

        this.starfield.tilePositionX -= 3.5
        this.stars.tilePositionY -= 3.5
        
        if(!this.gameOver) {
            this.p1Rocket.update()
            this.ship01.update()
            this.ship02.update()
            this.ship03.update()
            this.tship01.update()
            this.tship02.update()
        }

        if(this.checkCollision(this.p1Rocket, this.ship03)) {
            this.p1Rocket.reset()
            this.shipExplode(this.ship03)
        }
        if(this.checkCollision(this.p1Rocket, this.ship02)) {
            this.p1Rocket.reset()
            this.shipExplode(this.ship02)
        }
        if(this.checkCollision(this.p1Rocket, this.ship01)) {
            this.p1Rocket.reset()
            this.shipExplode(this.ship01)
        }
        if(this.checkCollision(this.p1Rocket, this.tship01)) {
            this.p1Rocket.reset()
            this.shipExplode(this.tship01)
        }
        if(this.checkCollision(this.p1Rocket, this.tship02)) {
            this.p1Rocket.reset()
            this.shipExplode(this.tship02)
        }
    }

    checkCollision(rocket, ship) {
        if(rocket.x < ship.x + ship.width && 
            rocket.x + rocket.width > ship.x && rocket.y < ship.y + ship.height 
            && rocket.height + rocket.y > ship.y) {
            return true
        } else {
            return false
        }
    }

    shipExplode(ship) {

        let allexp = ['sfx-explosion1','sfx-explosion2','sfx-explosion3','sfx-explosion4','sfx-explosion5']
        let randomexp = Phaser.Math.RND.pick(allexp)

        ship.alpha = 0
        let boom = this.add.sprite(ship.x, ship.y, 'explosion').setOrigin(0,0);
        boom.anims.play('explode')
        boom.on('animationcomplete', () => {
            ship.reset()
            ship.alpha = 1
            boom.destroy()
        })

        this.time_left += this.time_bon
        this.p1Score += ship.points
        this.scoreLeft.text = this.p1Score
        this.sound.play(randomexp)
    }

    miss() {
        this.time_left -= this.time_pen
        if(this.time_left < 0) {
            this.end()
        }
    }

    end() {
        if(this.gameOver) return
        this.gameOver = true

        let scoreConfig = {
            fontFamily: 'Courier',
            fontSize: '28px',
            backgroundColor: '#F3B141',
            color: '#843605',
            align: 'right',
            padding: {
                top: 5,
                bottom: 5,
            },
            fixedWidth: 0
        }

        this.add.text(game.config.width/2, game.config.height/2, 'GAME OVER', scoreConfig).setOrigin(0.5)
        this.add.text(game.config.width/2, game.config.height/2 + 64, 'Press (R) to Restart or ← for menu', scoreConfig).setOrigin(0.5) 

        
    }

}
