import * as THREE from 'three'
import EventEmitter from './EventEmitter'
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { GLTFLoader } from 'three/examples/jsm/Addons.js';
export default class Resources extends EventEmitter
{
    constructor(sources, environmentEnabled)
    {
        super()

        // Options 
        this.sources = sources
        this.environmentEnabled = environmentEnabled

        // Setup
        this.items = {}
        this.toLoad = this.sources.length
        this.loaded = 0

        this.setLoaders()
        this.startLoading()
    }

    setLoaders()
    {
        this.loaders = {}
        this.loaders.textureLoader = new THREE.TextureLoader()
        this.loaders.cubeTextureLoader = new THREE.CubeTextureLoader()
        this.loaders.fontLoader = new FontLoader()
    }

    startLoading()
    {
        if(this.sources.length == 0)
        {
            console.log("finished loading no resources")
            this.trigger('ready')
            return
        } 
        

        for(const source of this.sources)
        {

            if(source.environmentAsset && !this.environmentEnabled)
            {
                console.log("skipping loading of environment asset:", source.name)
                this.toLoad--
                continue
            }
            
            if(source.type === 'texture')
            {
                this.loaders.textureLoader.load(
                    source.path,
                    (file) => 
                    {
                        this.sourceLoaded(source, file)
                    }
                )
            }
            else if(source.type === 'cubeTexture')
            {
                this.loaders.cubeTextureLoader.load(
                    source.path,
                    (file) => 
                    {
                        this.sourceLoaded(source, file)
                    }
                )
            } else if(source.type === 'font')
            {
                this.loaders.fontLoader.load(
                    source.path,
                    (file) => 
                    {
                        this.sourceLoaded(source, file)
                    }
                )
            }
            // TODO: Add GLTF Support

            else if(source.type === 'gltfModel')
            {
                const gltfLoader = new GLTFLoader();
                gltfLoader.load(
                    source.path,
                    (file) => 
                    {
                        this.sourceLoaded(source, file)
                    }
                )
            }
        }
    }
    
    sourceLoaded(source, file)
    {
        this.items[source.name] = file

        this.loaded++

        if(this.loaded === this.toLoad)
        {
            console.log("finished loading resources")
            this.trigger('ready')
        }
    }
}