class Rocket extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, frame) {
        super(scene, x, y, texture, frame)

        scene.add.existing(this)
        this.isFiring = false
        this.moveSpeed = 2.5
        this.sfxshot = scene.sound.add('sfx-shot')
    }

    update() {
        if(keyLEFT.isDown && this.x >= borderUIsize + this.width) {
            this.x -= this.moveSpeed
        } else if (keyRIGHT.isDown && this.x <= game.config.width - borderUIsize - this.width) {
            this.x += this.moveSpeed
        }
        

        if(Phaser.Input.Keyboard.JustDown(keyFIRE) && !this.isFiring) {
            this.isFiring = true
            this.sfxshot.play()
        }

        if(this.isFiring && this.y >= borderUIsize * 3 + borderPadding) {
            this.y -= this.moveSpeed
        }

        if(this.y <= borderUIsize * 3 + borderPadding) {
            this.scene.miss()
            this.isFiring = false
            this.y = game.config.height - borderUIsize - borderPadding
        }
    }

    reset() {
        this.isFiring = false
        this.y = game.config.height - borderUIsize - borderPadding
    }
}