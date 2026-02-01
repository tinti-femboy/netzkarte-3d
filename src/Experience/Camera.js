import * as THREE from "three"
import Experience from "./Experience.js"
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export default class Camera
{
    constructor()
    {
        this.experience = new Experience()
        this.sizes = this.experience.sizes
        this.scene = this.experience.scene
        this.canvas = this.experience.canvas
        this.time = this.experience.time
        this.config = this.experience.config
        this.towerData = this.experience.towerData


        this.setInstance()
        this.setPosition()

        if(this.experience.controlsEnabled)
        {
            this.setOrbitControls()

            
        } 
    }

    setInstance()
    {
        this.instance = new THREE.PerspectiveCamera(
            30,
            this.sizes.width / this.sizes.height,
            1,
            10000
        )

        

        this.scene.add(this.instance)
    }

    setOrbitControls()
    {
    this.setPosition()
    
    this.controls = new OrbitControls(this.instance, this.canvas)
    this.controls.enableDamping = true

    this.setPosition()

    }

    resize()
    {
        this.instance.aspect = this.sizes.width / this.sizes.height
        this.instance.updateProjectionMatrix()
    }

    setPosition()
    {
        this.instance.position.x = Math.sin(Date.now() * 0.0001) * 70
        this.instance.position.y = this.towerData.poleHeight + 10 + Math.sin(Date.now() * 0.0001) * 5
        this.instance.position.z = Math.cos(Date.now() * 0.0001) * 70
        this.instance.lookAt(0, this.towerData.averageUnitHeight, 0)
    }

    update()
    {
        if(this.experience.controlsEnabled)
        {
            this.controls.update()
            
        } 

        else 
        {
            this.setPosition()
        }

    }

}
