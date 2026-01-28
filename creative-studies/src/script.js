import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import GUI from 'lil-gui'

/**
 * Base
 */
// Debug
const gui = new GUI()
gui.hide();


// Scene
const scene = new THREE.Scene()

const canvas = document.querySelector('canvas.webgl');


// Cursor:
window.addEventListener('mousemove', (event) => {
    // cursor.x = event.clientX / sizes.width - 0.5;
    // cursor.y = -(event.clientY / sizes.height - 0.5);
    // console.log(cursor)
})

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()
const particleTexture = textureLoader.load('textures/particles/4.png')
const matcapTexture = textureLoader.load('./textures/matcaps/3.png');
matcapTexture.colorSpace = THREE.SRGBColorSpace;
const material = new THREE.MeshMatcapMaterial({matcap: matcapTexture});


// PARTICLES
// geometry
// const particlesGeometry = new THREE.SphereGeometry(1,32, 32)
// //material
// const particlesMaterial = new THREE.PointsMaterial({
//     size: 0.02,
//     sizeAttenuation: true
// })
// //points
// const particles = new THREE.Points(particlesGeometry, particlesMaterial)

const particlesGeometry = new THREE.BufferGeometry(1,32, 32)
const count = 25000;
const positions = new Float32Array(count * 3)
const colors = new Float32Array(count * 3);
for (let i = 0; i < count; i++) {
    const result = Math.random() < 0.5 ? 1 : 0;
    positions[i] = ((Math.random() - (result ? 0.5 : -0.5)) * (result ? 15 : -15))
    colors[i] =  Math.random();
}
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
//material
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.02,
    sizeAttenuation: true,
})
// particlesMaterial.color =new THREE.Color(0xff88cc)
particlesMaterial.transparent = true;
// use alpha map for transparency
particlesMaterial.alphaMap = particleTexture;
particlesMaterial.alphaTest = 0.001;
// particlesMaterial.depthTest = true;
particlesMaterial.depthWrite = false;
particlesMaterial.blending = THREE.MultiplyBlending;
particlesMaterial.vertexColors = true

//points
const particles = new THREE.Points(particlesGeometry, particlesMaterial)

scene.add(particles)

/**
 * Test cube
 */
// const cube = new THREE.Mesh(
//     new THREE.BoxGeometry(1, 1, 1),
//     new THREE.MeshBasicMaterial()
// )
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
camera.position.z = 0
camera.position.x = -1.68
camera.rotation.y = 1.31
gui.add(camera.position, 'x').min(-5).max(5).step(0.01)
gui.add(camera.position, 'y').min(-5).max(5).step(0.01)
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

// Audio
const audioListener = new THREE.AudioListener();
const featuredSound = new THREE.Audio( audioListener );
const loader = new THREE.AudioLoader();
const audioBuffer = await loader.loadAsync( 'audio/weird-inside.mp3' );
featuredSound.setBuffer( audioBuffer );
featuredSound.setVolume( 0.3 )
featuredSound.pause();


// Canvas
let clicked = false;
let started = false
canvas.addEventListener('mousedown', e => { clicked = true; });
canvas.addEventListener('mousemove', e => { clicked = false; });
canvas.addEventListener('mouseup', () => {
    if (clicked) {
        featuredSound.isPlaying ? featuredSound.pause() : featuredSound.play()
    }
    clicked = false; 
})

// // Audio Analyzation
// const analyser = new THREE.AudioAnalyser( featuredSound, 32 );
// const data = analyser.getAverageFrequency();
// console.log(data)


const fontLoader = new FontLoader();
let text;
fontLoader.load('fonts/helvetiker_regular.typeface.json', (font) => {
    const textGeometry = new TextGeometry(
        "CLICK TO PLAY",
        {
           font: font,
           size: 0.2,
           depth: 0.1,
           curveSegments: 8,
           bevelEnabled: true,
           bevelThickness: 0.015,
           bevelSize: 0.01,
           bevelOffset: 0,
           bevelSegments: 4,
           
        }
    );
    text = new THREE.Mesh(textGeometry, material);
    text.position.z = 0
    text.position.x = 0.45;
    text.rotation.x = -1.31
    text.rotation.y = 0.57
    text.rotation.z = 1.07;
    gui.add(text.position, 'x').min(-5).max(5).step(0.01)
    gui.add(text.position, 'y').min(-5).max(5).step(0.01)
    gui.add(text.rotation, 'z').min(-5).max(5).step(0.01)
    gui.add(text.rotation, 'y').min(-5).max(5).step(0.01)
    textGeometry.center();
    scene.add(text)
    camera.lookAt(text)
    // console.log('done', scene)

    let firstClick = false;
    window.addEventListener('click', () => {
        // console.log('ok', scene)
        scene.children[2].visible = false;
        // scene.getObjectByName(textGeometry)
    })
})  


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
    camera.rotation.y = Math.sin((Math.PI / 2) * elapsedTime * .25)
    camera.position.x = 1.68 + Math.sin(elapsedTime / 12.5)
    camera.position.y = 1.31 + Math.cos(elapsedTime / 12.5)
    controls.update()

    //Update particles
    // particles.rotation.y = Math.sin((Math.PI / 3) * elapsedTime * .25) 
    // for (let i = 0; i < count; i++) {
    //     const i3 = i*3;
    //     const x =  particlesGeometry.attributes.position.array[i3 + 0]
    //     particlesGeometry.attributes.position.array[i3+1] = Math.sin(elapsedTime + x);
    //      particlesGeometry.attributes.position.array[i3+2] = Math.sin(elapsedTime + x);
    // }

    particlesGeometry.attributes.position.needsUpdate = true

    //Update particles
    // particles.rotation.y = Math.sin((Math.PI / 3) * elapsedTime * .25) 

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()