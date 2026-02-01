export default [

    // {
    //     name: 'sunTexture',
    //     type: 'texture',
    //     path: 'sun.png',
    // },
    // {
    //     name: 'gridTexture',
    //     type: 'texture',
    //     path: 'grid.png',
    // },
    // {
    //     name: 'circleTexture',
    //     type: 'texture',
    //     path: 'circle.png',
    // },
    {
        name: 'terrainModel',
        type: 'gltfModel',
        path: 'models/terrain.glb',
        environmentAsset: true,
    },
    {
        name: 'terrainMatcapTexture',
        type: 'texture',
        path: 'textures/grass.jpg',
        environmentAsset: true,
    },
        {
        name: 'concreteTexture',
        type: 'texture',
        path: 'textures/concrete512.png',
        environmentAsset: false,
    },

]
