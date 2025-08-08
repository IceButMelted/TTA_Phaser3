import Phaser from 'phaser'

export default class Game extends Phaser.Scene{
    constructor(){
        super('game')
    }

    preload(){
        this.load.atlas('Bunny_Idle','assets/Character/Bunny_Idle.png','assets/Character/Bunny_Idle.json');
    }

    create(){
        this.add.image('Bunny_Idle');
    }
}