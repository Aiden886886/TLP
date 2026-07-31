/* =====================================
Digital Tarot Sanctuary
JavaScript Core System
===================================== */



// ===============================
// Tarot Database Container
// 后续78张牌数据继续加入这里
// ===============================


const tarotArchive = [{
id:"00",
name:"The Fool",
cn:"愚人",
category:"Major Arcana",
image:"00-the-fool.jpg",
symbol:
"New Beginning · Freedom · Adventure",
upright:
"Represents curiosity, new experiences and the courage to step into the unknown.",
reversed:
"May suggest hesitation, carelessness or lack of direction."
},


{
id:"01",
name:"The Magician",
cn:"魔术师",
category:"Major Arcana",
image:"01-the-magician.jpg",
symbol:
"Creation · Power · Action",
upright:
"Represents creativity, skill and the ability to transform ideas into reality.",
reversed:
"May indicate unused potential or scattered energy."
},


{
id:"02",
name:"The High Priestess",
cn:"女祭司",
category:"Major Arcana",
image:"02-the-high-priestess.jpg",
symbol:
"Intuition · Mystery · Wisdom",
upright:
"Represents inner knowledge, intuition and hidden understanding.",
reversed:
"May suggest ignoring inner feelings or confusion."
},


{
id:"03",
name:"The Empress",
cn:"皇后",
category:"Major Arcana",
image:"03-the-empress.jpg",
symbol:
"Creation · Beauty · Nurturing",
upright:
"Represents growth, creativity and connection with nature.",
reversed:
"May represent creative blocks or lack of care."
},


{
id:"04",
name:"The Emperor",
cn:"皇帝",
category:"Major Arcana",
image:"04-the-emperor.jpg",
symbol:
"Authority · Structure · Stability",
upright:
"Represents leadership, order and responsibility.",
reversed:
"May suggest rigidity or excessive control."
},


{
id:"05",
name:"The Hierophant",
cn:"教皇",
category:"Major Arcana",
image:"05-the-hierophant.jpg",
symbol:
"Tradition · Knowledge · Guidance",
upright:
"Represents learning, tradition and shared wisdom.",
reversed:
"May indicate questioning old beliefs."
},


{
id:"06",
name:"The Lovers",
cn:"恋人",
category:"Major Arcana",
image:"06-the-lovers.jpg",
symbol:
"Connection · Choice · Harmony",
upright:
"Represents relationships, values and meaningful choices.",
reversed:
"May suggest imbalance or difficult decisions."
},


{
id:"07",
name:"The Chariot",
cn:"战车",
category:"Major Arcana",
image:"07-the-chariot.jpg",
symbol:
"Direction · Willpower · Victory",
upright:
"Represents determination and moving forward.",
reversed:
"May indicate lack of control or unclear goals."
},


{
id:"08",
name:"Strength",
cn:"力量",
category:"Major Arcana",
image:"08-strength.jpg",
symbol:
"Courage · Patience · Inner Power",
upright:
"Represents emotional strength and confidence.",
reversed:
"May suggest self-doubt."
},


{
id:"09",
name:"The Hermit",
cn:"隐者",
category:"Major Arcana",
image:"09-the-hermit.jpg",
symbol:
"Reflection · Solitude · Wisdom",
upright:
"Represents searching for deeper understanding.",
reversed:
"May suggest isolation or avoiding reflection."
},


{
id:"10",
name:"Wheel of Fortune",
cn:"命运之轮",
category:"Major Arcana",
image:"10-wheel-of-fortune.jpg",
symbol:
"Cycles · Change · Opportunity",
upright:
"Represents movement, change and new possibilities.",
reversed:
"May indicate resistance to change."
},


{
id:"11",
name:"Justice",
cn:"正义",
category:"Major Arcana",
image:"11-justice.jpg",
symbol:
"Balance · Truth · Fairness",
upright:
"Represents honesty, balance and responsibility.",
reversed:
"May suggest imbalance or unclear judgment."
},


{
id:"12",
name:"The Hanged Man",
cn:"倒吊人",
category:"Major Arcana",
image:"12-the-hanged-man.jpg",
symbol:
"Perspective · Pause · Surrender",
upright:
"Represents seeing situations from another viewpoint.",
reversed:
"May indicate resistance or delay."
},


{
id:"13",
name:"Death",
cn:"死神",
category:"Major Arcana",
image:"13-death.jpg",
symbol:
"Transformation · Ending · Renewal",
upright:
"Represents transformation and the beginning of a new phase.",
reversed:
"May suggest difficulty accepting change."
},


{
id:"14",
name:"Temperance",
cn:"节制",
category:"Major Arcana",
image:"14-temperance.jpg",
symbol:
"Harmony · Balance · Healing",
upright:
"Represents patience and finding balance.",
reversed:
"May indicate imbalance or excess."
},


{
id:"15",
name:"The Devil",
cn:"恶魔",
category:"Major Arcana",
image:"15-the-devil.jpg",
symbol:
"Attachment · Desire · Shadow",
upright:
"Represents recognizing personal limitations.",
reversed:
"May suggest breaking unhealthy patterns."
},


{
id:"16",
name:"The Tower",
cn:"高塔",
category:"Major Arcana",
image:"16-the-tower.jpg",
symbol:
"Change · Revelation · Awakening",
upright:
"Represents sudden realization and transformation.",
reversed:
"May suggest avoiding necessary change."
},


{
id:"17",
name:"The Star",
cn:"星星",
category:"Major Arcana",
image:"17-the-star.jpg",
symbol:
"Hope · Inspiration · Renewal",
upright:
"Represents hope, creativity and emotional renewal.",
reversed:
"May indicate loss of confidence."
},


{
id:"18",
name:"The Moon",
cn:"月亮",
category:"Major Arcana",
image:"18-the-moon.jpg",
symbol:
"Dreams · Mystery · Intuition",
upright:
"Represents imagination and exploring the unknown.",
reversed:
"May suggest confusion or hidden fears."
},


{
id:"19",
name:"The Sun",
cn:"太阳",
category:"Major Arcana",
image:"19-the-sun.jpg",
symbol:
"Joy · Success · Vitality",
upright:
"Represents happiness, clarity and positive energy.",
reversed:
"May suggest temporary obstacles."
},


{
id:"20",
name:"Judgement",
cn:"审判",
category:"Major Arcana",
image:"20-judgement.jpg",
symbol:
"Awakening · Reflection · Renewal",
upright:
"Represents self-evaluation and new awareness.",
reversed:
"May indicate avoiding important realizations."
},


{
id:"21",
name:"The World",
cn:"世界",
category:"Major Arcana",
image:"21-the-world.jpg",
symbol:
"Completion · Achievement · Unity",
upright:
"Represents completion and reaching a meaningful stage.",
reversed:
"May suggest unfinished matters."
},{
id:"22",
name:"Ace of Wands",
cn:"权杖王牌",
category:"Minor Arcana",
image:"22-ace-of-wands.jpg",
symbol:"Inspiration · Potential · Creation",
upright:"Represents new ideas, motivation and creative energy.",
reversed:"May suggest delays or lack of direction."
},


{
id:"23",
name:"Two of Wands",
cn:"权杖二",
category:"Minor Arcana",
image:"23-two-of-wands.jpg",
symbol:"Planning · Vision · Exploration",
upright:"Represents future planning and discovering possibilities.",
reversed:"May indicate fear of stepping forward."
},


{
id:"24",
name:"Three of Wands",
cn:"权杖三",
category:"Minor Arcana",
image:"24-three-of-wands.jpg",
symbol:"Expansion · Progress · Opportunity",
upright:"Represents growth and looking toward the future.",
reversed:"May suggest limited vision."
},


{
id:"25",
name:"Four of Wands",
cn:"权杖四",
category:"Minor Arcana",
image:"25-four-of-wands.jpg",
symbol:"Celebration · Stability · Harmony",
upright:"Represents joy, achievement and community.",
reversed:"May indicate temporary instability."
},


{
id:"26",
name:"Five of Wands",
cn:"权杖五",
category:"Minor Arcana",
image:"26-five-of-wands.jpg",
symbol:"Challenge · Competition · Conflict",
upright:"Represents competition and testing abilities.",
reversed:"May suggest avoiding necessary confrontation."
},


{
id:"27",
name:"Six of Wands",
cn:"权杖六",
category:"Minor Arcana",
image:"27-six-of-wands.jpg",
symbol:"Victory · Recognition · Confidence",
upright:"Represents success and appreciation.",
reversed:"May indicate lack of confidence."
},


{
id:"28",
name:"Seven of Wands",
cn:"权杖七",
category:"Minor Arcana",
image:"28-seven-of-wands.jpg",
symbol:"Defense · Courage · Persistence",
upright:"Represents standing firm and protecting values.",
reversed:"May suggest feeling overwhelmed."
},


{
id:"29",
name:"Eight of Wands",
cn:"权杖八",
category:"Minor Arcana",
image:"29-eight-of-wands.jpg",
symbol:"Speed · Movement · Communication",
upright:"Represents fast progress and momentum.",
reversed:"May indicate delays."
},


{
id:"30",
name:"Nine of Wands",
cn:"权杖九",
category:"Minor Arcana",
image:"30-nine-of-wands.jpg",
symbol:"Resilience · Strength · Persistence",
upright:"Represents endurance after challenges.",
reversed:"May suggest exhaustion."
},


{
id:"31",
name:"Ten of Wands",
cn:"权杖十",
category:"Minor Arcana",
image:"31-ten-of-wands.jpg",
symbol:"Responsibility · Burden · Effort",
upright:"Represents carrying responsibilities.",
reversed:"May suggest releasing unnecessary weight."
},


{
id:"32",
name:"Page of Wands",
cn:"权杖侍者",
category:"Minor Arcana",
image:"32-page-of-wands.jpg",
symbol:"Curiosity · Discovery · Adventure",
upright:"Represents enthusiasm and new ideas.",
reversed:"May suggest lack of preparation."
},


{
id:"33",
name:"Knight of Wands",
cn:"权杖骑士",
category:"Minor Arcana",
image:"33-knight-of-wands.jpg",
symbol:"Action · Passion · Energy",
upright:"Represents bold movement and ambition.",
reversed:"May indicate impulsiveness."
},


{
id:"34",
name:"Queen of Wands",
cn:"权杖皇后",
category:"Minor Arcana",
image:"34-queen-of-wands.jpg",
symbol:"Confidence · Creativity · Charm",
upright:"Represents confidence and inspiration.",
reversed:"May suggest insecurity."
},


{
id:"35",
name:"King of Wands",
cn:"权杖国王",
category:"Minor Arcana",
image:"35-king-of-wands.jpg",
symbol:"Leadership · Vision · Influence",
upright:"Represents creative leadership.",
reversed:"May indicate impatience."
},{
id:"36",
name:"Ace of Cups",
cn:"圣杯王牌",
category:"Minor Arcana",
image:"36-ace-of-cups.jpg",
symbol:"Emotion · Love · New Feelings",
upright:"Represents emotional openness, compassion and new connections.",
reversed:"May suggest blocked emotions or difficulty expressing feelings."
},


{
id:"37",
name:"Two of Cups",
cn:"圣杯二",
category:"Minor Arcana",
image:"37-two-of-cups.jpg",
symbol:"Connection · Partnership · Harmony",
upright:"Represents meaningful relationships and mutual understanding.",
reversed:"May indicate imbalance in relationships."
},


{
id:"38",
name:"Three of Cups",
cn:"圣杯三",
category:"Minor Arcana",
image:"38-three-of-cups.jpg",
symbol:"Celebration · Friendship · Joy",
upright:"Represents friendship, support and shared happiness.",
reversed:"May suggest social distance or misunderstandings."
},


{
id:"39",
name:"Four of Cups",
cn:"圣杯四",
category:"Minor Arcana",
image:"39-four-of-cups.jpg",
symbol:"Reflection · Contemplation · Awareness",
upright:"Represents looking inward and reconsidering choices.",
reversed:"May indicate renewed interest and awareness."
},


{
id:"40",
name:"Five of Cups",
cn:"圣杯五",
category:"Minor Arcana",
image:"40-five-of-cups.jpg",
symbol:"Loss · Reflection · Acceptance",
upright:"Represents processing disappointment and emotions.",
reversed:"May suggest healing and moving forward."
},


{
id:"41",
name:"Six of Cups",
cn:"圣杯六",
category:"Minor Arcana",
image:"41-six-of-cups.jpg",
symbol:"Memory · Nostalgia · Innocence",
upright:"Represents memories, kindness and past connections.",
reversed:"May indicate difficulty leaving the past."
},


{
id:"42",
name:"Seven of Cups",
cn:"圣杯七",
category:"Minor Arcana",
image:"42-seven-of-cups.jpg",
symbol:"Choices · Imagination · Dreams",
upright:"Represents possibilities and exploring options.",
reversed:"May suggest confusion becoming clearer."
},


{
id:"43",
name:"Eight of Cups",
cn:"圣杯八",
category:"Minor Arcana",
image:"43-eight-of-cups.jpg",
symbol:"Departure · Search · Transformation",
upright:"Represents leaving behind what no longer serves you.",
reversed:"May suggest fear of change."
},


{
id:"44",
name:"Nine of Cups",
cn:"圣杯九",
category:"Minor Arcana",
image:"44-nine-of-cups.jpg",
symbol:"Satisfaction · Pleasure · Gratitude",
upright:"Represents emotional fulfillment and appreciation.",
reversed:"May indicate temporary dissatisfaction."
},


{
id:"45",
name:"Ten of Cups",
cn:"圣杯十",
category:"Minor Arcana",
image:"45-ten-of-cups.jpg",
symbol:"Harmony · Happiness · Connection",
upright:"Represents emotional harmony and belonging.",
reversed:"May suggest unrealistic expectations."
},


{
id:"46",
name:"Page of Cups",
cn:"圣杯侍者",
category:"Minor Arcana",
image:"46-page-of-cups.jpg",
symbol:"Creativity · Sensitivity · Curiosity",
upright:"Represents imagination and emotional discovery.",
reversed:"May indicate emotional immaturity."
},


{
id:"47",
name:"Knight of Cups",
cn:"圣杯骑士",
category:"Minor Arcana",
image:"47-knight-of-cups.jpg",
symbol:"Romance · Inspiration · Movement",
upright:"Represents following feelings and imagination.",
reversed:"May suggest unrealistic dreams."
},


{
id:"48",
name:"Queen of Cups",
cn:"圣杯皇后",
category:"Minor Arcana",
image:"48-queen-of-cups.jpg",
symbol:"Compassion · Intuition · Care",
upright:"Represents emotional wisdom and empathy.",
reversed:"May indicate emotional overload."
},


{
id:"49",
name:"King of Cups",
cn:"圣杯国王",
category:"Minor Arcana",
image:"49-king-of-cups.jpg",
symbol:"Balance · Emotional Control · Wisdom",
upright:"Represents emotional maturity and stability.",
reversed:"May suggest suppressed emotions."
},{
id:"50",
name:"Ace of Swords",
cn:"宝剑王牌",
category:"Minor Arcana",
image:"50-ace-of-swords.jpg",
symbol:"Clarity · Truth · Insight",
upright:"Represents clear thinking, new ideas and breakthroughs.",
reversed:"May suggest confusion or unclear decisions."
},


{
id:"51",
name:"Two of Swords",
cn:"宝剑二",
category:"Minor Arcana",
image:"51-two-of-swords.jpg",
symbol:"Choice · Balance · Decision",
upright:"Represents a moment of reflection and difficult choices.",
reversed:"May indicate avoiding an important decision."
},


{
id:"52",
name:"Three of Swords",
cn:"宝剑三",
category:"Minor Arcana",
image:"52-three-of-swords.jpg",
symbol:"Truth · Release · Healing",
upright:"Represents facing emotions and accepting reality.",
reversed:"May suggest recovery and emotional healing."
},


{
id:"53",
name:"Four of Swords",
cn:"宝剑四",
category:"Minor Arcana",
image:"53-four-of-swords.jpg",
symbol:"Rest · Recovery · Reflection",
upright:"Represents pause, recovery and inner peace.",
reversed:"May indicate restlessness or burnout."
},


{
id:"54",
name:"Five of Swords",
cn:"宝剑五",
category:"Minor Arcana",
image:"54-five-of-swords.jpg",
symbol:"Conflict · Strategy · Tension",
upright:"Represents challenges and lessons from conflict.",
reversed:"May suggest reconciliation."
},


{
id:"55",
name:"Six of Swords",
cn:"宝剑六",
category:"Minor Arcana",
image:"55-six-of-swords.jpg",
symbol:"Transition · Journey · Moving Forward",
upright:"Represents leaving difficulties behind.",
reversed:"May indicate difficulty moving on."
},


{
id:"56",
name:"Seven of Swords",
cn:"宝剑七",
category:"Minor Arcana",
image:"56-seven-of-swords.jpg",
symbol:"Strategy · Independence · Awareness",
upright:"Represents planning and careful thinking.",
reversed:"May suggest hidden issues becoming visible."
},


{
id:"57",
name:"Eight of Swords",
cn:"宝剑八",
category:"Minor Arcana",
image:"57-eight-of-swords.jpg",
symbol:"Restriction · Perspective · Fear",
upright:"Represents feeling limited by thoughts or circumstances.",
reversed:"May indicate finding freedom and solutions."
},


{
id:"58",
name:"Nine of Swords",
cn:"宝剑九",
category:"Minor Arcana",
image:"58-nine-of-swords.jpg",
symbol:"Reflection · Anxiety · Awareness",
upright:"Represents worries and inner concerns.",
reversed:"May suggest recovery from fear."
},


{
id:"59",
name:"Ten of Swords",
cn:"宝剑十",
category:"Minor Arcana",
image:"59-ten-of-swords.jpg",
symbol:"Ending · Transformation · Release",
upright:"Represents completion of a difficult phase.",
reversed:"May indicate gradual recovery."
},


{
id:"60",
name:"Page of Swords",
cn:"宝剑侍者",
category:"Minor Arcana",
image:"60-page-of-swords.jpg",
symbol:"Curiosity · Observation · Learning",
upright:"Represents curiosity and seeking knowledge.",
reversed:"May suggest rushing into conclusions."
},


{
id:"61",
name:"Knight of Swords",
cn:"宝剑骑士",
category:"Minor Arcana",
image:"61-knight-of-swords.jpg",
symbol:"Action · Ambition · Determination",
upright:"Represents quick action and strong ideas.",
reversed:"May indicate impulsive behavior."
},


{
id:"62",
name:"Queen of Swords",
cn:"宝剑皇后",
category:"Minor Arcana",
image:"62-queen-of-swords.jpg",
symbol:"Wisdom · Independence · Honesty",
upright:"Represents clear judgment and honesty.",
reversed:"May suggest emotional distance."
},


{
id:"63",
name:"King of Swords",
cn:"宝剑国王",
category:"Minor Arcana",
image:"63-king-of-swords.jpg",
symbol:"Logic · Authority · Knowledge",
upright:"Represents intellectual power and fairness.",
reversed:"May indicate misuse of authority."
},{
id:"64",
name:"Ace of Pentacles",
cn:"星币王牌",
category:"Minor Arcana",
image:"64-ace-of-pentacles.jpg",
symbol:"Opportunity · Stability · Growth",
upright:"Represents new opportunities, resources and practical beginnings.",
reversed:"May suggest missed opportunities or insecurity."
},


{
id:"65",
name:"Two of Pentacles",
cn:"星币二",
category:"Minor Arcana",
image:"65-two-of-pentacles.jpg",
symbol:"Balance · Adaptation · Management",
upright:"Represents handling responsibilities and finding balance.",
reversed:"May indicate being overwhelmed."
},


{
id:"66",
name:"Three of Pentacles",
cn:"星币三",
category:"Minor Arcana",
image:"66-three-of-pentacles.jpg",
symbol:"Teamwork · Skill · Learning",
upright:"Represents cooperation and improving abilities.",
reversed:"May suggest lack of teamwork."
},


{
id:"67",
name:"Four of Pentacles",
cn:"星币四",
category:"Minor Arcana",
image:"67-four-of-pentacles.jpg",
symbol:"Security · Control · Possession",
upright:"Represents stability and protecting resources.",
reversed:"May indicate excessive attachment."
},


{
id:"68",
name:"Five of Pentacles",
cn:"星币五",
category:"Minor Arcana",
image:"68-five-of-pentacles.jpg",
symbol:"Challenge · Support · Recovery",
upright:"Represents difficult periods and seeking support.",
reversed:"May suggest improvement and recovery."
},


{
id:"69",
name:"Six of Pentacles",
cn:"星币六",
category:"Minor Arcana",
image:"69-six-of-pentacles.jpg",
symbol:"Giving · Balance · Generosity",
upright:"Represents exchange, kindness and fairness.",
reversed:"May indicate imbalance in giving."
},


{
id:"70",
name:"Seven of Pentacles",
cn:"星币七",
category:"Minor Arcana",
image:"70-seven-of-pentacles.jpg",
symbol:"Patience · Growth · Evaluation",
upright:"Represents waiting for results and reflection.",
reversed:"May suggest impatience."
},


{
id:"71",
name:"Eight of Pentacles",
cn:"星币八",
category:"Minor Arcana",
image:"71-eight-of-pentacles.jpg",
symbol:"Practice · Dedication · Mastery",
upright:"Represents learning and improving through effort.",
reversed:"May indicate lack of focus."
},


{
id:"72",
name:"Nine of Pentacles",
cn:"星币九",
category:"Minor Arcana",
image:"72-nine-of-pentacles.jpg",
symbol:"Independence · Achievement · Comfort",
upright:"Represents confidence and personal success.",
reversed:"May suggest dependence on others."
},


{
id:"73",
name:"Ten of Pentacles",
cn:"星币十",
category:"Minor Arcana",
image:"73-ten-of-pentacles.jpg",
symbol:"Legacy · Family · Completion",
upright:"Represents long-term stability and achievement.",
reversed:"May indicate instability in foundations."
},


{
id:"74",
name:"Page of Pentacles",
cn:"星币侍者",
category:"Minor Arcana",
image:"74-page-of-pentacles.jpg",
symbol:"Learning · Opportunity · Study",
upright:"Represents curiosity and practical growth.",
reversed:"May suggest lack of preparation."
},


{
id:"75",
name:"Knight of Pentacles",
cn:"星币骑士",
category:"Minor Arcana",
image:"75-knight-of-pentacles.jpg",
symbol:"Discipline · Reliability · Progress",
upright:"Represents patience and consistent effort.",
reversed:"May suggest stagnation."
},


{
id:"76",
name:"Queen of Pentacles",
cn:"星币皇后",
category:"Minor Arcana",
image:"76-queen-of-pentacles.jpg",
symbol:"Care · Practical Wisdom · Comfort",
upright:"Represents nurturing and grounded energy.",
reversed:"May indicate imbalance between work and life."
},


{
id:"77",
name:"King of Pentacles",
cn:"星币国王",
category:"Minor Arcana",
image:"77-king-of-pentacles.jpg",
symbol:"Success · Security · Leadership",
upright:"Represents achievement and responsible management.",
reversed:"May suggest material focus or stubbornness."
}];


// =====================================
// Three Card Journey
// =====================================


const threeButton =
document.querySelector(
".three-draw-btn"
);



if(threeButton){


threeButton.onclick=()=>{


const cards =
document.querySelectorAll(
".three-card"
);



cards.forEach(
(card)=>{


let inner =
card.querySelector(
".three-inner"
);


if(inner){


inner.classList.add(
"open"
);


}


});


};


}






// =====================================
// Archive Filter
// =====================================


const filterButtons =
document.querySelectorAll(
".filter-bar button"
);



filterButtons.forEach(
button=>{


button.onclick=()=>{


let type =
button.dataset.filter;



const grid =
document.querySelector(
".card-grid"
);



grid.innerHTML="";



tarotArchive
.filter(
card=>{


if(type==="all")
return true;


if(type==="Major Arcana")
return card.category==="Major Arcana";


return card.category==="Minor Arcana";


}

)

.forEach(
(card,index)=>{


let item =
document.createElement(
"div"
);


item.className =
"archive-card";



item.innerHTML=`

<div class="archive-inner">

<div class="archive-front">

<img src="assets/cards/${card.image}">

<h3>${card.name}</h3>

</div>


<div class="archive-back">

<h3>${card.cn}</h3>

<p>${card.symbol}</p>

</div>

</div>

`;



grid.appendChild(item);


});


};


});






// =====================================
// Card Modal
// =====================================


const modal =
document.querySelector(
".card-modal"
);


const closeModal =
document.querySelector(
".close-modal"
);



if(closeModal){


closeModal.onclick=()=>{


modal.classList.remove(
"active"
);


};


}






// =====================================
// Final Start
// =====================================


window.addEventListener(
"DOMContentLoaded",
()=>{


createGallery();


loadJourney();


});















// ===============================
// 页面进入动画
// ===============================


window.addEventListener(
"load",
()=>{


const entrance =
document.querySelector(
".entrance-screen"
);


setTimeout(()=>{


if(entrance){

entrance.remove();

}


},3500);


});







// ===============================
// 星空粒子系统
// ===============================


const stars =
document.getElementById(
"stars"
);


if(stars){


for(let i=0;i<150;i++){


let star =
document.createElement(
"span"
);



star.style.position="fixed";


star.style.width =
Math.random()*3+"px";


star.style.height =
star.style.width;



star.style.background =
"#fff";



star.style.borderRadius =
"50%";



star.style.left =
Math.random()*100+"vw";



star.style.top =
Math.random()*100+"vh";



star.style.opacity =
Math.random();



star.style.animation =
`
starMove
${3+Math.random()*8}s
infinite alternate
`;



stars.appendChild(star);


}


}



const starStyle =
document.createElement(
"style"
);



starStyle.innerHTML = `

@keyframes starMove{

from{

transform:translateY(0);

}

to{

transform:translateY(-40px);

}

}

`;



document.head.appendChild(
starStyle
);








// ===============================
// 鼠标月光效果
// ===============================


const cursorLight =
document.querySelector(
".cursor-light"
);



document.addEventListener(
"mousemove",
(e)=>{


if(cursorLight){


cursorLight.style.left =
e.clientX+"px";


cursorLight.style.top =
e.clientY+"px";


}


});








// ===============================
// 开始旅程按钮
// ===============================


const startButton =
document.querySelector(
".start-btn"
);



if(startButton){


startButton.onclick=()=>{


document
.querySelector("#explore")
.scrollIntoView(
{
behavior:"smooth"
}
);


};


}









// ===============================
// 单牌抽取
// ===============================


const drawButton =
document.querySelector(
".draw-btn"
);



let currentCard=null;



if(drawButton){


drawButton.onclick=()=>{


if(
tarotArchive.length===0
)return;



const index =
Math.floor(
Math.random()
*
tarotArchive.length
);



currentCard =
tarotArchive[index];



showSingleCard(
currentCard
);



saveHistory(
currentCard
);



};


}







function showSingleCard(card){


const result =
document.querySelector(
".single-result"
);


if(!result)return;



result.classList.remove(
"hidden"
);



document
.getElementById(
"result-image"
)
.src =

"assets/cards/"
+
card.image;



document
.getElementById(
"result-name"
)
.innerHTML =

card.name
+
"<br>"
+
card.cn;



document
.getElementById(
"result-keyword"
)
.innerHTML =

card.symbol;



document
.getElementById(
"result-description"
)
.innerHTML =

card.upright;



}









// ===============================
// 收藏系统
// ===============================


const favoriteButton =
document.getElementById(
"favorite-btn"
);



if(favoriteButton){


favoriteButton.onclick=()=>{


if(!currentCard)return;


addFavorite(
currentCard
);


favoriteButton.innerHTML =
"✦ Collected";


};


}







function addFavorite(card){


let favorites =

JSON.parse(

localStorage.getItem(
"tarotFavorites"
)

)||[];




if(
!favorites.includes(
card.name
)
){


favorites.push(
card.name
);


}


localStorage.setItem(

"tarotFavorites",

JSON.stringify(
favorites
)


);


loadJourney();


}








// ===============================
// 历史记录
// ===============================


function saveHistory(card){


let history =

JSON.parse(

localStorage.getItem(
"tarotHistory"
)

)||[];




history.unshift(

{

name:card.name,

time:
new Date()
.toLocaleString()

}

);




history =
history.slice(
0,
20
);



localStorage.setItem(

"tarotHistory",

JSON.stringify(
history
)

);



}









// ===============================
// 我的旅程读取
// ===============================


function loadJourney(){



const favoriteBox =
document.getElementById(
"favorite-list"
);



const historyBox =
document.getElementById(
"history-list"
);



if(!favoriteBox)return;





let favorites =

JSON.parse(

localStorage.getItem(
"tarotFavorites"
)

)||[];




favoriteBox.innerHTML =


favorites.length

?

favorites
.map(
x=>
`
<p>
✦ ${x}
</p>
`
)
.join("")


:

"<p>No collected cards.</p>";








let history =

JSON.parse(

localStorage.getItem(
"tarotHistory"
)

)||[];




historyBox.innerHTML =


history
.map(

x=>

`
<p>
${x.name}
<br>
<small>
${x.time}
</small>
</p>
`

)
.join("");



}







// ===============================
// 图鉴生成
// ===============================


function createGallery(){


const grid =
document.querySelector(
".card-grid"
);



if(!grid)return;



grid.innerHTML="";



tarotArchive.forEach(
(card,index)=>{


let item =
document.createElement(
"div"
);


item.className =
"archive-card";



item.innerHTML=

`

<div class="archive-inner">


<div class="archive-front">


<img
src="assets/cards/${card.image}"
alt="${card.name}"
>



<h3>

${card.name}

</h3>


</div>



<div class="archive-back">


<h3>
${card.cn}
</h3>


<p>

${card.symbol}

</p>


<button
class="view-card"
data-index="${index}"
>

Explore

</button>


</div>


</div>

`;



grid.appendChild(
item
);


});


}








// ===============================
// 初始化
// ===============================


window.addEventListener(
"DOMContentLoaded",
()=>{


createGallery();


loadJourney();


});
