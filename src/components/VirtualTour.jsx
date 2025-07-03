import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PatanScene from "../scenes/PatanScene";
import SwoyambhuScene from "../scenes/SwoyambhuScene";
import BoudhaScene from "../scenes/BoudhaScene";
import BhaktapurScene from "../scenes/BhaktapurScene"; 





const sceneComponents = [
{ name: "patan", component: PatanScene },
{ name: "swoyambhu", component: SwoyambhuScene },
{ name: "boudha", component: BoudhaScene },
{ name: "bhaktapur", component: BhaktapurScene },
// Add the rest: { name: "bhaktapur", component: BhaktapurScene }, etc.
];

function VirtualTour() {
const [selectedSceneIndex, setSelectedSceneIndex] = useState(null);
const navigate = useNavigate(); 

const pickRandomScene = () => {
const randomIndex = Math.floor(Math.random() * sceneComponents.length);
setSelectedSceneIndex(randomIndex);
};

useEffect(() => {
pickRandomScene();
}, []);

if (selectedSceneIndex === null) return null;

const SelectedScene = sceneComponents[selectedSceneIndex].component;

return (
<>
{/* Navigation Header */}
<div style={{ position: "absolute", top: 20, left: 20, zIndex: 999 }}>
{/* <button onClick={pickRandomScene}>🔁 Restart</button> */}
<button onClick={() => navigate("/")}>🏠</button> 
</div>

  {/* Render the selected A-Frame scene */}
  <SelectedScene />
</>
);
}

export default VirtualTour;