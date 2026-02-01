import './style.css';
import Experience from './Experience/Experience.js';

let num = window.location.pathname.split('+')[0].replace('/', '');
if (num === "") {
    num = "1"; // Default tower ID
}

let enableEnvironment = false;
if (window.location.pathname.split('+')[1] === "true") {
    enableEnvironment = true;
} else {
    enableEnvironment = false;
}

let enableCameraControls = false;
if (window.location.pathname.split('+')[2] === "true") {
    enableCameraControls = true;
} else {
    enableCameraControls = false;
}

const url = `https://api.netzkarte.app/towers/${num}`;
console.log(`Fetching tower data for URL: ${url}`);
fetch(url)
    .then(res => res.json())
    .then(towerData => {
        const experience = new Experience(
            document.querySelector('canvas.webgl'),
            towerData,
            enableEnvironment,
            enableCameraControls
        );
        window.experience = experience;
    });
