import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { TransformControls } from "three/addons/controls/TransformControls.js";

// シーン、カメラ、レンダラーを作成
let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
let renderer = new THREE.WebGLRenderer();
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0xfff8e1);
document.body.appendChild(renderer.domElement);

// カメラの位置を設定
camera.position.set(5, 5, 5);
camera.lookAt(0, 0, 0);

// OrbitControlsを追加​
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

window.addEventListener("keydown", (event) => {
 
    if (event.key === "g") {
        transformControls.setMode("translate");
    }
 
    if (event.key === "r") {
        transformControls.setMode("rotate");
    }
 
});
 
controls.enableDamping = true;
controls.dampingFactor = 0.05;


// ライトを追加
const light = new THREE.PointLight(0xffffff, 5, 50);
light.position.set(3, 3, 3);
scene.add(light);
// 環境光
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
);
scene.add(ambientLight);

// 太陽光
const directionalLight =
    new THREE.DirectionalLight(
        0xffffff,
        2
    );

directionalLight.position.set(
    20,
    30,
    20
);

scene.add(directionalLight);

// 座標軸を表示
const axesHelper = new THREE.AxesHelper(20);
scene.add(axesHelper);
// グリッド
const gridHelper = new THREE.GridHelper(
    200,      // 広さ
    40,       // 分割数
    0x444444,
    0x999999
);

gridHelper.position.y = -0.1;
scene.add(gridHelper);





// Grassland​
 const grassGeometry = new THREE.PlaneGeometry(100, 100);
 const grassMaterial = new THREE.MeshStandardMaterial({
 color: 0x78b85a,
 roughness: 1
 });
 const grassland = new THREE.Mesh(grassGeometry, grassMaterial);

// Lay the plane horizontally​
 grassland.rotation.x = -Math.PI / 2;//そのままだとXZ平面に立ってしまうので横に寝かせる。​
 grassland.position.y = -0.1; //レールの下になるよう、各員調整して下さい。​
 scene.add(grassland);


// River shape​
 const riverShape = new THREE.Shape();
 riverShape.moveTo(-50, 10);
 riverShape.bezierCurveTo( -30, 20, -20, 0, -5, 5 );
 riverShape.bezierCurveTo( 10, 10, 20, 25, 35, 15 );
 riverShape.bezierCurveTo( 45, 10, 50, 5, 55, 5 );
 riverShape.lineTo(55, -3);
 riverShape.bezierCurveTo( 35, 0, 20, 15, 5, -2 );
 riverShape.bezierCurveTo( -10, -15, -25, -8, -50, 2 );
 riverShape.closePath();

 // River geometry​
 const riverGeometry = new THREE.ShapeGeometry(riverShape);
 const riverMaterial = new THREE.MeshStandardMaterial({color: 0x45b9e8,roughness: 0.3,side: THREE.DoubleSide });
 const river = new THREE.Mesh( riverGeometry, riverMaterial );

 // Place the river horizontally ​
 river.rotation.x = -Math.PI / 2;//横に寝かせる​
 river.position.y = -0.05;//各員調整の事​

 scene.add(river);


// Railway bridge group
const bridge = new THREE.Group();

// Bridge deck
const deckGeometry = new THREE.BoxGeometry(16, 0.5, 5);
const deckMaterial = new THREE.MeshStandardMaterial({
  color: 0x795438,
});

const deck = new THREE.Mesh(deckGeometry, deckMaterial);
deck.position.y = 1.5;
bridge.add(deck);

// Bridge side rails
const railGeometry = new THREE.BoxGeometry(16, 0.8, 0.3);
const railMaterial = new THREE.MeshStandardMaterial({
  color: 0x573923,
});

const rail1 = new THREE.Mesh(railGeometry, railMaterial);
rail1.position.set(0, 2.0, -2.3);
bridge.add(rail1);

const rail2 = new THREE.Mesh(railGeometry, railMaterial);
rail2.position.set(0, 2.0, 2.3);
bridge.add(rail2);

// Bridge pillars
const pillarGeometry = new THREE.BoxGeometry(0.8, 2, 0.8);
const pillarMaterial = new THREE.MeshStandardMaterial({
  color: 0x8b8174,
});

for (let x = -6; x <= 6; x += 12) {
  for (let z = -1.5; z <= 1.5; z += 3) {
    const pillar = new THREE.Mesh(pillarGeometry, pillarMaterial);
    pillar.position.set(x, 0.5, z);
    bridge.add(pillar);
  }
}
scene.add(bridge);
bridge.scale.set(0.85, 1, 1)
bridge.position.set(-8.5, -1.7, 1.8);
bridge.rotation.y = THREE.MathUtils.degToRad(98);

const transformControls = new TransformControls( camera, renderer.domElement );
scene.add(transformControls.getHelper());
transformControls.attach(bridge);

transformControls.addEventListener(
    "dragging-changed",
    function(event){
        controls.enabled =
            !event.value;
    }
);

transformControls.addEventListener(
    "mouseUp",
    function(){

        console.log(
            "Position:",
            bridge.position.x.toFixed(1),
            bridge.position.y.toFixed(1),
            bridge.position.z.toFixed(1)
        );

                console.log(
            "Rotation:",
            THREE.MathUtils.radToDeg(
                bridge.rotation.y
            ).toFixed(1)
        );

    }
);
 

//
// レール寸法の定義
//
const RAIL_CENTER_RADIUS = 10;   // レール中心半径
const RAIL_WIDTH = 1.5;          // レール幅（線路間隔）
const INNER_RADIUS = RAIL_CENTER_RADIUS - RAIL_WIDTH / 2;
const OUTER_RADIUS = RAIL_CENTER_RADIUS + RAIL_WIDTH / 2;

//
// レールマテリアル
//
const RailMaterial = new THREE.MeshStandardMaterial({
    color: 0x777777,
    roughness: 0.4,
    metalness: 0.2,
});


// RailGroup
const RailGroup = new THREE.Group();

// 内側レール
const innerRail = new THREE.Mesh(
    new THREE.TorusGeometry(INNER_RADIUS, 0.03, 12, 128),
    RailMaterial
);

innerRail.rotation.x = Math.PI / 2;

// 外側レール
const outerRail = new THREE.Mesh(
    new THREE.TorusGeometry(OUTER_RADIUS, 0.03, 12, 128),
    RailMaterial
);

outerRail.rotation.x = Math.PI / 2;

// 枕木の形状
const sleeperGeometry = new THREE.BoxGeometry(
    0.18,  // 幅
    0.12,  // 高さ
    2.0   // 長さ
);

// 枕木の材質
const sleeperMaterial = new THREE.MeshStandardMaterial({
    color: 0x79502b
});

// 枕木の原型
const sleeperTemplate = new THREE.Mesh(
    sleeperGeometry,
    sleeperMaterial
);

// 枕木をまとめるGroup
const sleepersGroup = new THREE.Group();

// 30本の枕木を配置
for (let i = 0; i < 30; i++) {

    // 回転の中心となるGroup
    const pivot = new THREE.Group();

    // 枕木を複製
    const sleeper = sleeperTemplate.clone();

    // 円の中心から9.5離れた位置に置く
    sleeper.position.set(0, -0.1, RAIL_CENTER_RADIUS);

    pivot.add(sleeper);

    // 12度ずつ回転
    pivot.rotation.y = i * Math.PI * 2 / 30;

    sleepersGroup.add(pivot);
}

//scene.add(sleepersGroup);

class wheel extends THREE.Object3D { // Three.jsのObject3Dクラスを継承​
    constructor(radius, width, segments, color, x, y, z){
        super();

        this.geometry = new THREE.CylinderGeometry(
            radius,
            radius,
            width,
            segments
        );

        this.material = new THREE.MeshPhongMaterial({
            color: color
        });

        this.mesh = new THREE.Mesh(
            this.geometry,
            this.material
        );

        this.position.set(x, y, z);

        this.mesh.rotation.y = Math.PI / 2;
        this.mesh.rotation.z = Math.PI / 2;

        this.add(this.mesh);
    }

    rotateWheel(speed) {
        this.rotation.z += speed;
    }
  }


class toytrain extends THREE.Group {

    constructor(){

        super();

        this.wheels = [];

        // ボディ
        const cubeGeometry =
            new THREE.BoxGeometry(1.2,2,1.8);

        const cubeMaterial =
            new THREE.MeshPhongMaterial({
                color: 0x0000ff
            });

        const cube =
            new THREE.Mesh(
                cubeGeometry,
                cubeMaterial
            );

        cube.position.set(3.5,0.3,0);

        this.add(cube);

        // 円筒
        const cylinderGeometry =
            new THREE.CylinderGeometry(
                0.8,0.8,2,20
            );

        const cylinderMaterial =
            new THREE.MeshBasicMaterial({
                color: 0x00ff00
            });

        const cylinder =
            new THREE.Mesh(
                cylinderGeometry,
                cylinderMaterial
            );

        cylinder.rotation.z =
            Math.PI/2;

        cylinder.position.x = 2;

        this.add(cylinder);

        // 三角
        const coneGeometry =
            new THREE.ConeGeometry(
                0.3,
                0.5,
                20
            );

        const coneMaterial =
            new THREE.MeshBasicMaterial({
                color: 0x8b4513,
            });

        const cone =
            new THREE.Mesh(
                coneGeometry,
                coneMaterial
            );

        cone.rotation.x =
            Math.PI;

        cone.position.set(
            1.5,
            0.9,
            0
        );

        this.add(cone);

        // 小さい車輪
        const wheel1 =
            new wheel(
                0.3,0.1,20,
                0xffff00, 
                1.5,-0.8,0.6
            );
        const wheel1material =
            new THREE.MeshStandardMaterial({
                color: 0xffff00,
                flatShading: true
            });
        wheel1.mesh.material = wheel1material;

        const woodTexture =
            new THREE.TextureLoader().load(
                "mokume.png"
            );

        const wheel2 =
            new wheel(
                0.3,0.1,20,
                0xffff00,
                2.2,-0.8,0.6
            );

        const wheel2material =
            new THREE.MeshStandardMaterial({
                map: woodTexture
            });
        wheel2.mesh.material = wheel2material;    

        const wheel3 =
            new wheel(
                0.3,0.1,20,
                0xffff00,
                1.5,-0.8,-0.6
            );

        const wheel3material =
            new THREE.MeshStandardMaterial({
                color: 0xffff00,
                wireframe: true
            });
        wheel3.mesh.material = wheel3material;

        const wheel4 =
            new wheel(
                0.3,0.1,20,
                0xffff00,
                2.2,-0.8,-0.6
            );

        const wheel4material =
            new THREE.MeshStandardMaterial({
                map: woodTexture
            });
        wheel4.mesh.material = wheel4material;

        // 大車輪
        const wheelBig1 =
            new wheel(
                0.5,0.1,20,
                0xff0000,
                3.5,-0.8,1
            );

        const wheelBig1material =
            new THREE.MeshStandardMaterial({
                color: 0xff0000,
                wireframe: true
            });
        wheelBig1.mesh.material = wheelBig1material;

        const wheelBig2 =
            new wheel(
                0.5,0.1,20,
                0xff0000,
                3.5,-0.8,-1
            );

        this.wheels.push(
            wheel1,
            wheel2,
            wheel3,
            wheel4,
            wheelBig1,
            wheelBig2
        );

        this.add(wheel1);
        this.add(wheel2);
        this.add(wheel3);
        this.add(wheel4);
        this.add(wheelBig1);
        this.add(wheelBig2);
    }

    update(){

        this.wheels.forEach(w=>{
            this.rotation.y = Math.PI / 2;
            w.rotateWheel(0.05);
        });
    }
}

const train = new toytrain();
const orbitGroup = new THREE.Group();
//Toytrainを公転グループに入れる
orbitGroup.add(train);
//円の中心から10だけ離す
train.position.set(10, 1, 0);
train.rotation.y = Math.PI / 2;
//シーンに追加
scene.add(orbitGroup);



//
// Groupへ追加
//
RailGroup.add(innerRail);
RailGroup.add(outerRail);
RailGroup.add(sleepersGroup);

scene.add(RailGroup);

// アニメーション 
function animate() {
 requestAnimationFrame(animate);
 // グループ全体をY軸の周りに回転
 train.update();
// 列車をレール上で公転
 orbitGroup.rotation.y += 0.01;
 controls.update();
 train.update(); 
 train.rotation.y = -Math.PI / 2;
 renderer.render(scene, camera);
} 
animate();