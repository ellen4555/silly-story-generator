const customName = document.getElementById("customName");
const randomize = document.querySelector(".randomize");
const story = document.querySelector(".story");

const storyText =
"On a sunny day with a temperature of 94 fahrenheit, :insertx: decided to explore :inserty:. Suddenly, :insertz:! Everyone nearby was amazed, but Bob couldn't stop laughing because :insertx: weighed nearly 300 pounds!";

const insertX = [
    "Captain Coconut",
    "Dancing Penguin",
    "Professor Pickles",
    "Ninja Banana",
    "Super Llama"
];
const insertY = [
    "the Chocolate Forest",
    "Rainbow Island",
    "the Moon Carnival",
    "Pirate Beach",
    "Mystery Castle"
];
const insertZ = [
    "a giant cupcake started singing",
    "they accidentally flew away on a balloon",
    "a dragon asked for a selfie",
    "they found a treasure chest full of popcorn",
    "a monkey challenged everyone to a dance battle"
];
function randomValue(array){

    return array[Math.floor(Math.random()*array.length)];

}

randomize.addEventListener("click",result);

function result(){

    let newStory = storyText;

    let xItem = randomValue(insertX);
    let yItem = randomValue(insertY);
    let zItem = randomValue(insertZ);

    newStory = newStory.replaceAll(":insertx:",xItem);
    newStory = newStory.replace(":inserty:",yItem);
    newStory = newStory.replace(":insertz:",zItem);

    if(customName.value !== ""){

        newStory = newStory.replace("Bob",customName.value);

    }

    if(document.getElementById("uk").checked){

        const weight = Math.round(300/14) + " stone";

        const temperature =
        Math.round((94-32)*5/9) + " centigrade";

        newStory = newStory.replace(
            "94 fahrenheit",
            temperature
        );

        newStory = newStory.replace(
            "300 pounds",
            weight
        );

    }

    story.textContent = newStory;
    story.style.display="block";

}