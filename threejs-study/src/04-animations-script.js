import * as THREE from 'three'
import gsap from 'gsap'

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Object
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// Sizes
const sizes = {
    width: 800,
    height: 600
}

// PERSPECTIVE Camera
// const camera = new THREE.PerspectiveCamera(140, sizes.width / sizes.height, 0.1, 100)
// ORTHOGRAPHIC CAMERA
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
camera.position.x = 3
camera.position.y = 3
camera.position.z = 3
scene.add(camera)

// ORTHOGRAPHIC CAMERA

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

//TIME
let time = Date.now();


//ANIMATE USING GSAP, ANIMATE MESH POSITION
const clock = new THREE.Clock();
// move back and forth
// gsap.to(mesh.position, {duration: 1, delay: 1, x: 2})
// gsap.to(mesh.position, {duration: 1, delay: 2, x: -2})
// gsap.to(mesh.position, {duration: 1, delay: 4, x: 2})

//ANIMATIONS
const tick = () => {
    // console.log('tick');

    // USING JAVASCRIPT TIME
    //TO NORMALIZE TIME and ANIMATION ACROSS DEVICES 
    // compare current time and previous time to get the delta (change in time)
    // const currentTime = Date.now();
    // const deltaTime = currentTime - time;
    // time = currentTime;

    // console.log(deltaTime)

    // // UPDATE OBJECTS
    // mesh.rotation.y += 0.001 * deltaTime;

    // USING THREE.JS CLOCK
    const elapsedTime = clock.getElapsedTime()
    console.log(elapsedTime)
    // camera.
    // 1 full rotation per second
    // mesh.rotation.y = elapsedTime * Math.PI * 2
    // move object in a circle
    // mesh.position.x = Math.sin(elapsedTime)
    // mesh.position.y = Math.cos(elapsedTime)
    // move camera in a circle
    // camera.position.x = Math.sin(elapsedTime)
    // camera.position.y = Math.cos(elapsedTime)
    // camera.lookAt(mesh.position)

    // RENDER
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()