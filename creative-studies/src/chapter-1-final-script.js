import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js'
// import typefaceFont from '/fonts/helvetiker_regular.typeface.json';
// console.log(typefaceFont)

/**
 * Base
 */
// Debug
const gui = new GUI()
gui.hide()


// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Axes Helper
const axesHelper = new THREE.AxesHelper();
// scene.add(axesHelper)

const donuts = [];
const nums = [];

//HDR
const hdrLoader = new HDRLoader();
hdrLoader.load('/textures/environmentMap/background.hdr', (environmentMap) => {
    environmentMap.mapping = THREE.EquirectangularReflectionMapping;
    scene.background = environmentMap;
    scene.environment = environmentMap;

    // DONUTS
    const dountGeometry = new THREE.TorusGeometry(0.3, 0.15, 12, 24);
    for (let i = 0; i < 500; i++) {
        const torus = new THREE.Mesh(dountGeometry, material);
        torus.position.x =  Math.random() * (5 - (-5)) + -5;
        torus.position.y =  Math.random() * (5 - (-5)) + -5;
        torus.position.z =  Math.random() * (5 - (-5)) + -5;
        torus.rotation.x = Math.random() * Math.PI
        torus.rotation.y = Math.random() * Math.PI
        const scale = Math.random()
        torus.scale.set(scale, scale, scale)
        donuts.push(torus)
        scene.add(torus)
    }

    const donutCount = 500;
    let countStart = 0;
    while (countStart < donutCount) {
        nums.push(Math.floor(Math.random() * 3) + 1)
        countStart++
    }
})

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()
const matcapTexture = textureLoader.load('./textures/matcaps/3.png');
matcapTexture.colorSpace = THREE.SRGBColorSpace;
const material = new THREE.MeshMatcapMaterial({matcap: matcapTexture});

// Font Loader
const fontLoader = new FontLoader();
fontLoader.load('fonts/helvetiker_regular.typeface.json', (font) => {
    const textGeometry = new TextGeometry(
        "TJ's CREATIVE",
        {
           font: font,
           size: 0.4,
           depth: 0.2,
           curveSegments: 8,
           bevelEnabled: true,
           bevelThickness: 0.03,
           bevelSize: 0.02,
           bevelOffset: 0,
           bevelSegments: 4,
           
        }
    );
    const textGeometry2 = new TextGeometry(
        "PLAYGROUND",
        {
           font: font,
           size: 0.4,
           depth: 0.2,
           curveSegments: 8,
           bevelEnabled: true,
           bevelThickness: 0.03,
           bevelSize: 0.02,
           bevelOffset: 0,
           bevelSegments: 4,
           
        }
    );
    const text = new THREE.Mesh(textGeometry, material)
    const text2 = new THREE.Mesh(textGeometry2, material)
    // textGeometry.computeBoundingBox();
    // textGeometry.translate(
    //     (textGeometry.boundingBox.max.x - 0.02) * - 0.5,
    //     (textGeometry.boundingBox.max.y - 0.02) * 1,
    //     (textGeometry.boundingBox.max.z - 0.03) * - 0.5,
    // )
    textGeometry.center();
    textGeometry2.center();
    text.position.y = .4
    text2.position.y = -.4
    scene.add(text, text2)
    // console.log('done', scene)
})  

/**
 * Object
 */
const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial()
)



/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
scene.add(camera)


// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()



const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()
    
    // ROTATE DONUTS
    donuts.forEach((donut, i) => {
        switch (nums[i]) {
            case 1:
                donut.rotation.x =  0.5 * elapsedTime
                // Code to execute if expression matches value1
                break;
            case 2:
                donut.rotation.y =  0.5 * elapsedTime
                // Code to execute if expression matches value2
                break;
            // ... more cases ...
            case 3:
                donut.rotation.z =  0.7 * elapsedTime
                break;
            default:
                // Code to execute if none of the cases match
        }
        
    })



    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()