import { useState, useEffect } from "react";
import "./App.css";


const animals = ["giraffe.webp", "elephant.webp", "kangaroo.webp"];


function getRandomAnimal() {
  const randomIndex = Math.floor(Math.random() * animals.length);
  return animals[randomIndex];
}

function App() {
  
  const [score, setScore] = useState(0); 
  const [round, setRound] = useState(0); 
  const [animal, setAnimal] = useState(getRandomAnimal()); 
  const [position, setPosition] = useState(-20); 
  const [photoTaken, setPhotoTaken] = useState(false); 

  
  useEffect(() => {
    const timer = setInterval(() => {
      setPosition((oldPosition) => oldPosition + 0.4);
    }, 20);

    
    return () => clearInterval(timer);
  }, []);

  
  useEffect(() => {
    if (position > 100) {
      setRound(round + 1);
      setAnimal(getRandomAnimal());
      setPhotoTaken(false);
      setPosition(-20); 
    }
  }, [position, round]);

  
  function takePicture() {
    if (photoTaken) return; 

    const sound = new Audio("/sounds/camera-shutter.mp3");
    sound.play();

    setScore(score + 1);
    setPhotoTaken(true);
  }

  
  return (
    <div className="game">
      <h1>Score: {score}</h1>
      <h2>Round: {round}</h2>
      <p className="instructions">Click the animal to take its picture!</p>

      <img
        src={"/images/" + animal}
        alt="animal"
        className="animal"
        style={{ left: position + "%" }}
        onClick={takePicture}
      />

      {photoTaken && <p className="message">📸 Nice shot!</p>}
    </div>
  );
}

export default App;
