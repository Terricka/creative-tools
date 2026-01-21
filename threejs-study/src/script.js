import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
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

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()
const matcapTexture = textureLoader.load('./textures/matcaps/3.png');
matcapTexture.colorSpace = THREE.SRGBColorSpace;

// Font Loader
const fontLoader = new FontLoader();
fontLoader.load('fonts/helvetiker_regular.typeface.json', (font) => {
    const textGeometry = new TextGeometry(
        "TJ's Creative",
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
        "Portfolio",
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

    const material = new THREE.MeshMatcapMaterial({matcap: matcapTexture});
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
    const dountGeometry = new THREE.TorusGeometry(0.2, 0.1, 12, 24);
    for (let i = 0; i < 500; i++) {
        const torus = new THREE.Mesh(dountGeometry, material);
        torus.position.x =  Math.random() * (5 - (-5)) + -5;
        torus.position.y =  Math.random() * (5 - (-5)) + -5;
        torus.position.z =  Math.random() * (5 - (-5)) + -5;
        torus.rotation.x = Math.random() * Math.PI
        torus.rotation.y = Math.random() * Math.PI
        const scale = Math.random()
        torus.scale.set(scale, scale, scale)
        scene.add(torus)
    }
})  

/**
 * Object
 */
const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial()
)

// scene.add(cube)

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

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()