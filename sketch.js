let posXCercle; // pour faire aller à droite le cercle
let posYCercle; // pour faire monter le cercle
let posXsquare; // pour faire aller à droite le carré
let posYsquare; // pour faire monter le carré
let positionfinalecercle;
let positionfinalesquare;
let startTime;
let img;
let imgBis;
let imgfinale;
let imgfinale2;
let ratio = 2;
let imgstart;
let img1;
let img2;
let img3;
let imgGo;
let sound_start;
let sound_chrono;
let sound_during;
let sound_end;
let etape;
let imgplat;
let condition1; 

// Load the image and create a p5.Image object.
function preload() {
  img = loadImage("Labyrinthe_1.png");
  imgBis = loadImage("Labyrinthe_1bis 3.png");
  sound_start = loadSound("Micro-ondes_Début1 - 25_02_2026 15.58.mp3");
  imgstart = loadImage("MIcrowave war_GIF.gif");
  sound_chrono = loadSound("3-2-1-countdown.mp3");
  sound_during = loadSound("Micro-Ondes_jeu_Final_26_02_2026 10.47.mp3");
  img1 = loadImage("1.png");
  img2 = loadImage("2.png");
  img3 = loadImage("3.png");
  imgGo = loadImage("GO.png");
  imgfinale = loadImage("congrats_1.png");
  imgfinale2 = loadImage("congrats_2.png");
  imgplat=loadImage('PLAT_GIF.gif')
  // sound_end = loadsound('')

  startTime = 0;
}

function setup() {
  createCanvas(1920, 1080);
  imgBis.loadPixels();
  posXCercle = 0;
  posYCercle = 520;
  posXsquare = 1880;
  posYsquare = 520;
  positionfinalecercle = [800, 520];
  positionfinalesquare = [1080,520];
  conditionfinale = positionfinalecercle
  sound_start.play();
  etape = "start"; // start ou décompte1 ou decompe2 etc. ou jeu ou fin
}

function draw() {
  // si c'esdt le début : afficher image de début

  switch (etape) {
    case "start":
      image(imgstart, 0, 0, width, height);
      break;

    case "decompte1":
      image(img1, 0, 0, width, height);
      // décompte le temps pour passer au 2 décompte
      if (millis() - startTime >= 1000) {
        etape = "decompte2";
        startTime = millis();
      } else {
        // on reste sur la première image
      }
      break;

    case "decompte2":
      image(img2, 0, 0, width, height);
      if (millis() - startTime >= 1000) {
        etape = "decompte3";
        startTime = millis();
      } else {
        // on reste sur la précédente image
      }
      break;

    case "decompte3":
      image(img3, 0, 0, width, height);
      if (millis() - startTime >= 1000) {
        etape = "decompte4";
        startTime = millis();
      } else {
        // on reste sur la précédente image
      }

      break;

    case "decompte4":
      image(imgGo, 0, 0, width, height);
      if (millis() - startTime >= 1000) {
        etape = "jeu";
        sound_during.loop();
      } else {
        // on reste sur la précédente image
      }
      break;

    case "jeu":
      image(img, 0, 0, img.width, img.height);

      // image(img, 0, 0, img.width, img.height);

      // variable img,x,y,l,h

      fill(0, 255, 255);
      rect(posXCercle, posYCercle, 40, 40); // x, y, width, height
      noStroke();

      fill(255, 0, 255);
      square(posXsquare, posYsquare, 40);
      noStroke();
      //---  carré gauche
      if ( 
        posXCercle == positionfinalecercle[0] &&
        posYCercle == positionfinalecercle[1]
      ) {
        etape = "fin1";
        sound_during.pause();
        sound_chrono.loop()
        startTime = millis();
  
      } else {
      }
      
       //---  carré droite
      if ( 
        posXsquare == positionfinalesquare[0] &&
        posYsquare == positionfinalesquare[1]
      ) {
        etape = "fin2";
        sound_during.pause();
        sound_chrono.loop()
        startTime = millis();
  
      } else {
      }
      
      
      break;
      
        case "fin1":
      image(imgfinale,0,0,imgfinale.width, imgfinale.height);
      if (millis() - startTime >= 1000) {
         image(imgplat,0,0,imgplat.width, imgplat.height);
        
      } else {
        // on reste sur la précédente image
      }

       break;
       
       case "fin2":
      image(imgfinale2,0,0,imgfinale2.width, imgfinale.height);
      if (millis() - startTime >= 1000) {
         image(imgplat,0,0,imgplat.width, imgplat.height);
        
      } else {
        // on reste sur la précédente image
      }
       
      }
  }
  function keyPressed() {
    let newpositions;

    // Lancer le timer puis le jeu avec le son
    if (keyCode === ENTER) {
      etape = "decompte1";
      sound_start.pause();
      sound_chrono.play();
      startTime = millis(); // on enregistre le top chrono
    }

    // Déplacer le Cercle en haut, en bas, à gauche, à droite
    if (key === "z") {
      newpositions = verifiePositionsXY(
        posXCercle,
        posXCercle,
        posYCercle,
        posYCercle - 40
      );
      posYCercle = newpositions[1];
    }

    if (key === "s") {
      newpositions = verifiePositionsXY(
        posXCercle,
        posXCercle,
        posYCercle,
        posYCercle + 40
      );
      posYCercle = newpositions[1];
    }

    if (key === "q") {
      newpositions = verifiePositionsXY(
        posXCercle,
        posXCercle - 40,
        posYCercle,
        posYCercle
      );
      posXCercle = newpositions[0];
    }

    if (key === "d") {
      newpositions = verifiePositionsXY(
        posXCercle,
        posXCercle + 40,
        posYCercle,
        posYCercle
      );
      posXCercle = newpositions[0];
    }

    // Déplacer le Carré en haut, en bas, à gauche, à droite

    if (keyCode === UP_ARROW) {
      newpositions = verifiePositionsXY(
        posXsquare,
        posXsquare,
        posYsquare,
        posYsquare - 40
      );
      posYsquare = newpositions[1];
    }

    if (keyCode === DOWN_ARROW) {
      newpositions = verifiePositionsXY(
        posXsquare,
        posXsquare,
        posYsquare,
        posYsquare + 40
      );
      posYsquare = newpositions[1];
    }

    if (keyCode === LEFT_ARROW) {
      newpositions = verifiePositionsXY(
        posXsquare,
        posXsquare - 40,
        posYsquare,
        posYsquare
      );
      posXsquare = newpositions[0];
    }

    if (keyCode === RIGHT_ARROW) {
      newpositions = verifiePositionsXY(
        posXsquare,
        posXsquare + 40,
        posYsquare,
        posYsquare
      );
      posXsquare = newpositions[0];
    }
  }
  //----------------
  function constrainObjectY(valueY) {
    let newValue = max(valueY, 0);
    newValue = min(newValue, 1040);
    return newValue;
  }
  function verifiePositionsXY(valueBeforeX, valueX, valueBeforeY, valueY) {
    let newValueX = max(valueX, 0);
    newValueX = min(newValueX, 1880);
    let newValueY = max(valueY, 0);
    newValueY = min(newValueY, 1040);

    // quelle est la couleur sous le nouveau point ?
    let color = imgBis.get(newValueX, newValueY);
    console.log(newValueX, newValueY, color);

    // est-ce qu'on est à la position finale
    if (
      newValueX == positionfinalecercle[0] &&
      newValueY == positionfinalecercle[1]
    ) {
      console.log("burger !!!");
      //img()
      //sound_end.play()
    } else {
    }

    if (color[0] == 255) {
      // ok
      return [newValueX, newValueY];
    } else {
      // pas OK
      return [valueBeforeX, valueBeforeY];
    }
  }
  function mousePressed() {
    console.log(mouseX, mouseY);
    console.log(img.get(mouseX * ratio, mouseY * ratio));
  
}
