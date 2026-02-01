import * as THREE from 'three'
import Sizes from "./Utils/Sizes.js"
import Time from "./Utils/Time.js"
import Camera from './Camera.js'
import Renderer from './Renderer.js'
import World from './World/World.js'
import Resources from './Utils/Resources.js'
import sources from './sources.js'
import Config from './Config.js'
import TowerData from './TowerData.js'


let instance = null

export default class Experience
{
    constructor(canvas, towerData, environmentEnabled, controlsEnabled)
    {
        if(instance)
        {
            return instance
        }

        instance = this

        
        this.canvas = canvas

        

        // Load config first
        this.environmentEnabled = environmentEnabled
        this.controlsEnabled = controlsEnabled
        console.log("Environment Enabled:", this.environmentEnabled)
        console.log("Controls Enabled:", this.controlsEnabled)
        this.config = new Config()

        this.time = new Time()


        
        // Setup
        this.sizes = new Sizes()
        this.towerData = new TowerData(towerData)
        
        this.scene = new THREE.Scene()
        this.resources = new Resources(sources, this.environmentEnabled)
        this.camera = new Camera(this.config.enableCameraControls) // Bool for controls
        this.renderer = new Renderer()
        this.world = new World()
        


        

        // Sizes resize event
        this.sizes.on('resize', () => 
        {
            this.resize()
        })

        // Time tick event
        this.time.on('tick', () =>
        {
            this.update()
        })

        


    }

    resize()
    {
        this.camera.resize()
        this.renderer.resize()
        this.world.resize()

    }

    update()
    {
        this.camera.update()
        this.world.update()
        this.renderer.update()
        
    }

    destroy()
    {
        this.sizes.off('resize')
        this.time.off('tick')
        
        // Traverse the whole scene
        this.scene.traverse((child) =>
        {
            if(child instanceof THREE.Mesh)
            {
                child.geometry.dispose()
                for(const key in child.material)
                {
                    const value = child.material[key]

                    if(value && typeof value.dispose === 'functions')
                    {
                        value.dispose()
                    }
                }
            }
        })
        if(this.camera.controls)
        {
            this.camera.controls.dispose
        }
        if(this.debug.active)
        {
            this.debug.ui.destroy()
        }
        this.renderer.instance.dispose()
    }

}
