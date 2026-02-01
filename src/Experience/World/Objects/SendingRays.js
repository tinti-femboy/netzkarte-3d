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
        this.geometry = new THREE.CylinderGeometry(0.15, 0.15, 0.5, 5);
    }


    setMaterial()
    {
    
        this.material = new THREE.MeshBasicMaterial({color: 0xff0000});
    }

    setMesh()
    {
        //this.mesh = new THREE.Mesh(this.geometry, this.material);
        for (const unit of this.towerData.raw.units) 
        {
            const mesh = new THREE.Mesh(this.geometry, this.material);
            mesh.scale.y = unit.safety_distance;
            mesh.rotation.x = Math.PI / 2;
            mesh.rotation.z = unit.mount_direction / 360 * (Math.PI * 2) //+ Math.PI / 2;
            mesh.position.y = unit.mount_height;

            mesh.position.x = Math.cos(unit.mount_direction * (Math.PI / 180)) * (unit.safety_distance);
            mesh.position.z = Math.sin(unit.mount_direction * (Math.PI / 180)) * (unit.safety_distance);

            this.scene.add(mesh);

        }
    
    }

    update()
    {
       // rotate mast
       mesh.rotation.y += 0.01;

    }

}