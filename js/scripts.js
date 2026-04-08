import {senators} from '../data/senators.js'
console.log(senators);

// HTML elements
const myNav = document.querySelector('nav')
const myUsa = document.querySelector('#senatorsHere')

// create an all US senators button
const btnAll = document.createElement('button')
btnAll.textContent = "All Senators"
btnAll.addEventListener('click', () => displayPeople(senators))


//add buttons to page
myNav.appendChild(btnAll)

//create a female US senators button with filtering
const btnWomen = document.createElement('button')
btnWomen.textContent = "Women"
btnWomen.addEventListener('click', () => {
    const arrayWomen = senators.filter(person => person.gender === 'F')
    displayPeople(arrayWomen)
})

//create a men US senators button with filtering
const btnMen = document.createElement('button')
btnMen.textContent = "Men"
btnMen.addEventListener('click', () => {
    const arrayMen = senators.filter(person => person.gender === 'M')
    displayPeople(arrayMen)
})

// create a button for the republicans US senators
const btnRepublican = document.createElement('button')
btnRepublican.textContent = "Republicans"
btnRepublican.addEventListener('click', () => {
    const arrayRepublican = senators.filter(person => person.party === 'R')
    displayPeople(arrayRepublican)
})

// create a button for the democrats US senators
const btnDemocrat = document.createElement('button')
btnDemocrat.textContent = "Democrats"
btnDemocrat.addEventListener('click', () => {
    const arrayDemocrat = senators.filter(person => person.party === 'D')
    displayPeople(arrayDemocrat)
})

// Button for the nav that allows filtering by all US senators
myNav.appendChild(btnAll);
myNav.appendChild(btnMen);
myNav.appendChild(btnWomen);
myNav.appendChild(btnRepublican);
myNav.appendChild(btnDemocrat);






//Loop through all the people
function displayPeople(x) {
    myUsa.innerHTML = ""
    x.forEach(person => {
        const myFigure = document.createElement('figure')

        const myImg = document.createElement('img')
        console.log(person.url)
        const deathStarArray = person.url.split('/')
        console.log(deathStarArray)
        const charNumber = deathStarArray[5]
        myImg.src = `https://unitedstates.github.io/images/congress/225x275/${person.id}.jpg`
        myImg.alt = `${person.first_name} ${person.last_name}`
        
        const myCaption = document.createElement('figcaption')
        myCaption.textContent = `${person.first_name} ${person.last_name}`
        
        const myParagraph = document.createElement('p')
        myParagraph.textContent = `Fax: ${person.fax}`

        // Switch case based on party
        switch(person.party) {
            case 'R':
                myFigure.classList.add('republican')
                console.log(`${person.first_name} ${person.last_name} is a Republican`)
                break
            case 'D':
                myFigure.classList.add('democrat')
                console.log(`${person.first_name} ${person.last_name} is a Democrat`)
                break
            case 'other':
                myFigure.classList.add('other')
                console.log(`${person.first_name} ${person.last_name} Other`)
                break
        }

        // parts of the card
        myFigure.appendChild(myImg)
        myFigure.appendChild(myCaption)
        myFigure.appendChild(myParagraph)
        

        //HTML page attachment
        myUsa.appendChild(myFigure)
    

        
    }//end of fat arrow


    )// end of the loop
} // end of the function

// call the function
displayPeople(senators);