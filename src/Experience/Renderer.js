import * as THREE from "three/webgpu"
import Experience from "./Experience";

export default class Renderer 
{
    constructor()
    {
        
        this.experience = new Experience()
        this.canvas = this.experience.canvas
        this.sizes = this.experience.sizes
        this.scene = this.experience.scene
        this.camera = this.experience.camera

        this.setInstance()
    }

    setInstance()
    {
        this.instance = new THREE.WebGPURenderer({
            canvas: this.canvas,
            antialias: true,
        })


        this.instance.setSize(this.sizes.width, this.sizes.height)
        this.instance.setPixelRatio(this.sizes.pixelRatio)
        this.instance.setClearColor(0x222222)


    }

    resize()
    {
        this.instance.setSize(this.sizes.width, this.sizes.height)
        this.instance.setPixelRatio(this.sizes.pixelRatio)


    }

    async update()
    {   

        this.instance.renderAsync(this.scene, this.camera.instance)
        if (this.instance.backend.isWebGLBackend === true) {
            document.querySelector('.menubar').innerHTML = 'Renderer: Web<b>GL</b>';
        } else if (this.instance.backend.isWebGPUBackend === true) {
            document.querySelector('.menubar').innerHTML = 'Renderer: Web<b>GPU</b>';
        } else {
            document.querySelector('.menubar').innerHTML = 'Renderer: <i>Unknown</i>';
        }
    }
}