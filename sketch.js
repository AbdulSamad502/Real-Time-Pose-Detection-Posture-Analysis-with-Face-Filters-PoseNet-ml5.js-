let capture;
let poseNet;
let singlePose;
let skeleton;
let faceImg;

function preload(){
    faceImg = loadImage('1.png'); // your image
}

function setup(){
    createCanvas(800, 500);

    capture = createCapture(VIDEO);
    capture.size(800, 500);
    capture.hide();

    poseNet = ml5.poseNet(capture, modelLoaded);
    poseNet.on('pose', receivePoses);
}

function receivePoses(poses){
    if(poses.length > 0){
        singlePose = poses[0].pose;
        skeleton = poses[0].skeleton;
    }
}

function modelLoaded(){
    console.log("Model Loaded");
}

function draw(){
    // ✅ DO NOT use background()
    image(capture, 0, 0, width, height);

    if(singlePose){

        // =====================
        // ✅ BIGGER DOTS
        // =====================
        noStroke();
        fill(0);

        for(let i = 0; i < singlePose.keypoints.length; i++){
            let kp = singlePose.keypoints[i];

            if(kp.score > 0.6){
                ellipse(kp.position.x, kp.position.y, 12, 12); // bigger
            }
        }

        // =====================
        // ✅ THICK SKELETON
        // =====================
        if(skeleton){
            stroke(0);
            strokeWeight(5); // thicker

            for(let j = 0; j < skeleton.length; j++){
                let partA = skeleton[j][0];
                let partB = skeleton[j][1];

                line(
                    partA.position.x,
                    partA.position.y,
                    partB.position.x,
                    partB.position.y
                );
            }
        }

        // =====================
        // ✅ GLASSES FIX (NO INVERT BUG)
        // =====================
        let leftEye = singlePose.leftEye;
        let rightEye = singlePose.rightEye;

        let d = dist(leftEye.x, leftEye.y, rightEye.x, rightEye.y);

        let centerX = (leftEye.x + rightEye.x) / 2;
        let centerY = (leftEye.y + rightEye.y) / 2;

        let angle = atan2(
            rightEye.y - leftEye.y,
            rightEye.x - leftEye.x
        );

        push();
        translate(centerX, centerY);
        rotate(angle);

        imageMode(CENTER);

        // 🔥 ONLY flip image (NOT canvas)
       

        image(faceImg, 0, 0, d * 2.2, d * 0.9);

        pop();

        // =====================
        // ✅ POSTURE TEXT
        // =====================
        let ls = singlePose.leftShoulder;
        let rs = singlePose.rightShoulder;

        let diff = abs(ls.y - rs.y);

        textSize(28);
        fill(0);

        if(diff < 20){
            text("Good Posture ✅", 20, 40);
        } else {
            text("Bad Posture ❌", 20, 40);
        }
    }
}