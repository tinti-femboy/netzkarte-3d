import * as THREE from 'three'
import Experience from "../Experience";

import Terrain from './Objects/Terrain.js'
import Stand from './Objects/Stand.js'
import SendingRays from './Objects/SendingRays.js'
import { ThreeMFLoader } from 'three/examples/jsm/Addons.js';

export default class World
{
    constructor()
    {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources

        
            this.resources.on('ready', () =>
            {
                if (this.experience.environmentEnabled) {
                    this.terrain = new Terrain()
                }
                this.stand = new Stand()
                this.sendingRays = new SendingRays()
                this.loadingComplete = true
            })
        

    }

    resize()
    {

    }

    update()
    {
        if(this.experience.environmentEnabled && this.loadingComplete)
        {
            this.terrain.update()
            this.stand.update()
        }
    }
}