import * as THREE from 'three';
import Experience from "../../Experience";

export default class Terrain
{
    constructor()
    {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        this.config = this.experience.config



        this.setGeometry()
        this.setMaterial()
        this.setMesh()
    }

    setGeometry()
    {
    
    }


    setMaterial()
    {

        // Basic White material
        this.material = new THREE.MeshNormalMaterial({
            wireframe: true,
        });

        this.innerMaterial = new THREE.MeshBasicMaterial({
            map: this.resources.items.terrainMatcapTexture,
            wireframe: true,
        });

        this.innerMaterial.map.repeat.set(10, 10);
        this.innerMaterial.map.wrapS = THREE.RepeatWrapping;
        this.innerMaterial.map.wrapT = THREE.RepeatWrapping;

    }

    setMesh()
    {

        this.gltf = this.resources.items.terrainModel; // GLTF result
        if (this.gltf && this.gltf.scene) {
            this.model = this.gltf.scene;
            this.model.position.set(0, 0, 0);
            this.model.scale.set(30, 30, 30);
            this.scene.add(this.model);
            this.model.children[0].material = this.innerMaterial;
            this.model.children[1].material = this.material;
        }
    }

    update()
    {
    }

}