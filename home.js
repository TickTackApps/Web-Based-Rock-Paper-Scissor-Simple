
let choices = document.querySelectorAll(".choice")
let userChoice = document.querySelector("#ucc")
let compChoice = document.querySelector("#ccc")

let userScore = document.querySelector(".user-score")
let compScore = document.querySelector(".comp-score")

let us = 0
let cs = 0

let arrChoices = ['rock', 'paper', 'scissor']
let arrImg = ["stone.png", "view.png", "scissors.png"]

choices.forEach((choice) =>{

    choice.addEventListener("click",()=>{

        let a = choice.getAttribute('id')
        
        userChoice.src = choice.querySelector('img').getAttribute('src')

        var ran = Math.floor(Math.random()*3)

        let b = arrChoices[ran]

        compChoice.src = arrImg[ran]

        if(a == "rock"){

            if(b == "scissor"){

                us++

            }else if(b == "paper"){

                cs++

            }

        }else if(a == "paper"){

            if(b == "rock"){

                us++

            }else if(b == "scissor"){
                
                cs++

            }

        }else if(a == "scissor"){

            if(b == "rock"){

                cs++

            }else if(b == "paper"){
                
                us++

            }

        }

        userScore.innerText = us.toString()
        compScore.innerText = cs.toString()

    } )

})

