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
        this.towerData = this.experience.towerData
       
        

        this.setGeometry()
        this.setMaterial()
        this.setMesh()
    }

    setGeometry()
    {
        this.geometry = new THREE.CylinderGeometry(0.5, 0.5, this.towerData.poleHeight, 32);
    }


    setMaterial()
    {

        // Basic White material
        this.material = new THREE.MeshBasicMaterial({ map: this.resources.items.concreteTexture });
        this.material.map.repeat.set(0.2, this.towerData.poleHeight / 10);
        this.material.map.wrapS = THREE.RepeatWrapping;
        this.material.map.wrapT = THREE.RepeatWrapping;
    }

    setMesh()
    {
        this.mesh = new THREE.Mesh(this.geometry, this.material);
        this.mesh.position.y =  this.towerData.poleHeight / 2;
        this.scene.add(this.mesh);

    }

    update()
    {
          

    }

}