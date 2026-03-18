let capture;
let poseNet;
let singlePose;
let skeleton;

function setup(){
    createCanvas(windowWidth, windowHeight);

    capture = createCapture(VIDEO);
    capture.size(windowWidth, windowHeight);
    capture.hide();

    poseNet = ml5.poseNet(capture, modelLoaded);
    poseNet.on('pose', receivePoses);
}

function windowResized(){
    resizeCanvas(windowWidth, windowHeight);
    capture.size(windowWidth, windowHeight);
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
    image(capture, 0, 0, width, height);

    if(singlePose){

        // =====================
        // ⚫ PROFESSIONAL DOTS
        // =====================
        noStroke();
        fill(20); // dark gray (better than pure black)

        for(let i = 0; i < singlePose.keypoints.length; i++){
            let kp = singlePose.keypoints[i];

            // 🔥 Only show confident points
            if(kp.score > 0.7){
                ellipse(
                    kp.position.x,
                    kp.position.y,
                    10, 10   // medium size
                );
            }
        }

        // =====================
        // 📏 THIN SMOOTH LINES
        // =====================
        if(skeleton){
            stroke(20);
            strokeWeight(2); // thin clean lines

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
        // 🧍 POSTURE DETECTION (IMPROVED)
        // =====================
        let ls = singlePose.leftShoulder;
        let rs = singlePose.rightShoulder;
        let nose = singlePose.nose;

        if(ls && rs && nose){

            let shoulderDiff = abs(ls.y - rs.y);

            fill(20);
            textSize(18);

            // 🔥 Better posture logic
            if(shoulderDiff < 15){
                text("Posture: Good ✅", 20, 40);
            } else if(shoulderDiff < 40){
                text("Posture: Slight Tilt ⚠️", 20, 40);
            } else {
                text("Posture: Bad ❌", 20, 40);
            }
        }
    }
}