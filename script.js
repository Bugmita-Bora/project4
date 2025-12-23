let randomNumber=(parseInt(Math.random()*100+1));//take decimal nhi.+1 taki 0 nhi aya
// const nhi lekste kyuki const mein value fixed h isiliye let lena prega
const submit=document.querySelector('#subt')
const userInput=document.querySelector('#guessField')
// const userinput=document.querySelector(`#guessField`).value
// value lene k lia .value v likh skte the direct
const guessSlot=document.querySelector('.guesses')
const remaining=document.querySelector('.lastResult')
const lowOrHi=document.querySelector('.lowOrHi')
const startOver=document.querySelector('.resultParas')
const p=document.createElement('p');
// In the number guessing game, the game logic needs to show messages dynamically, like:
// “You guessed it right!”
// “Game Over”
// “Start new game”
// These messages do not exist in the HTML initially.
// So we create them using JavaScript when needed.


// Why not write <p> directly in HTML? because:
// The message appears only after the game ends
// It should be created only when needed
// Dynamic behavior = JavaScript’s job


let prevGuess=[]; //store krne k lia
let numGuess=1

let playGame=true;//ye check hue bina kuch v nhi krskte h

if(playGame)
{
    submit.addEventListener('click',function(e){
    e.preventDefault()
    // Your button is inside a <form>:
    //Default browser behavior:
    //Clicking Submit ➜
    //Browser submits the form
     //Page reloads automatically
     //Result:
     //JS variables reset
     //Random number changes
     //Guess history disappears

     //Game breaks
    // what e.preventedfault()does
    //It tells the browser:
    //“STOP doing the default action”
    // In this case:
    //Stop form submission
    //Stop page reload
    //So now:
    //Game continues on the same page
    //JS controls everything
    const guess=parseInt(userInput.value)
    validateGuess(guess)
    })
}
function validateGuess(guess) //is the input a number?between 1and 100?
// is it empty?is it already guessed?
{
  if(isNaN(guess))alert('please enter a valid number')
  else if(guess<1) alert('please enter a valid number greter than 1')
  else if(guess>100)alert('please enter a valid number less than 100')
  else{
  prevGuess.push(guess)
  if(numGuess>=11)
  {
    displayGuess(guess)
    displayMesssage(`Game Over.Random number was ${randomNumber}`)
    endGame()
//Without endGame():
//User can keep submitting guesses
//Guess count keeps increasing
//Game never truly ends
//Logic breaks
//So endGame() is used to lock the game state
  }
  else{
    displayGuess(guess)
    checkGuess(guess)
  }
}
}

function checkGuess(guess)//it compares guess with random number
// decides if its correct/too high/toolow...updates mess on screen
{
    if(guess==randomNumber)
    {
      displayMesssage(`congratulations!!you guessed it correct`)
      endGame()
    }
    else if(guess<randomNumber)
    {
        displayMesssage(`The Number you guessed is smaller`)
    }
    else if(guess>randomNumber)
    {
        displayMesssage(`The Number you guessed is greater`)
    }
    
}
function displayGuess(guess) //input box bss current value dikhayega
// in order to store the previous history we have to use this function
{
    userInput.value=''
    // Input box = whiteboard
    //.value = what’s written
    //'' = erase everything
    guessSlot.innerHTML+=`${guess} `
    numGuess++
    remaining.innerHTML=`${11-numGuess}`

}

function displayMesssage(message)
{
   lowOrHi.innerHTML=`<h2>${message}</h2>`
}
function endGame()
{
userInput.value=''
userInput.setAttribute('disabled','')
p.classList.add('button')
p.innerHTML=`<h2 id="newGame">Start new Game</h2>`
startOver.appendChild(p)
playGame=false
newGame()
}

function newGame()
{
 const newGamesButton=document.querySelector('#newGame')
// h2 mein jo text h usko click krenge to kya hoga wo dekhne k lia
 newGamesButton.addEventListener('click',function(e){
  randomNumber=(parseInt(Math.random()*100+1))
// since new game hoga to random nhumber should be chnaged isiliye let random number kia h ekdm first mein
  prevGuess=[]
//pehle wala array discard krna prega 
  numGuess=1
  guessSlot.innerHTML=''
  remaining.innerHTML=`${11-numGuess}`
  userInput.removeAttribute('disabled')
  // endgame mein ye wala disable kia tha jisse user input aur nhi deksta
  // usko change krne k lia since new game h to wapas user ko input dena allow krna prega
  startOver.removeChild(p) 
  //Removes the “Start New Game” button from the page.
  playGame=true
  // game set as active

 })
}




