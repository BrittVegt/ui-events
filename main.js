/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)




// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
let scaleLink = document.querySelector('a[href="#frontend"]')

// Stap 2: addEventListener
scaleLink.addEventListener('click', scaleHandler)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...
function scaleHandler() {
  scaleLink.classList.toggle('scale')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', scaleHandler)






// Translate Animatie
let  translatelink = document.querySelector('a[href="#and"]')

// Stap 2: addEventListener
translatelink.addEventListener('click', translateHandler )

// Stap 3:
function translateHandler() {
  translatelink.classList.toggle('translate')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
translatelink.addEventListener('animationend', translateHandler)




// Translate Shake animatie
let shakeLink = document.querySelector('a[href="#development"]')

// Stap 2: 
shakeLink.addEventListener('dblclick', shakeHandler)

// stap 3
function shakeHandler() {
  shakeLink.classList.toggle('shake')
}

// Extraatje: haal de class weer weg zodra de animatie klaar is,
// zodat je 'm opnieuw kunt triggeren met een volgende dubbelklik
shakeLink.addEventListener('animationend', shakeHandler)


// Kleur voor Sprint-5
const sprintLink = document.querySelector('a[href="#sprint-5"]');

sprintLink.addEventListener('focus', () => {
  sprintLink.classList.add('active');
});

sprintLink.addEventListener('blur', () => {
  sprintLink.classList.remove('active');
});



//Verander tekst in link
const fixLink = document.querySelector('a[href="#fix"]');

// Slaat de originele tekst op
const origineleTekst = fixLink.textContent;

// Luisterd naar mouse over en veranderd de tekst
fixLink.addEventListener('mouseover', () => {
  fixLink.textContent = "Fixxiee"; // 
});

// Luister naar mouseout om de originele tekst terug te zetten
fixLink.addEventListener('mouseout', () => {
  fixLink.textContent = origineleTekst;
});



// Stap 1: Selecteer de link
const theLink = document.querySelector('a[href="#the"]');

// Stap 2: Luister naar mouseout + class toevoegen
theLink.addEventListener('mouseout', () => {
  theLink.classList.add('rotate');
});

// haalt class weg als klaar is
theLink.addEventListener('animationend', () => {
  theLink.classList.remove('rotate');
});