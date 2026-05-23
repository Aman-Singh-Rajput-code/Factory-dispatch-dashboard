const translations = {

  en:{
    dashboardTitle:"Factory Dispatch Intelligence Dashboard",
    dashboardSubtitle:"Mumbai Plant • Live Monitoring",
    summaryTitle:"Overall Dispatch Health: GOOD",
    summaryText:"85% on-time deliveries achieved this month. Operational efficiency remains stable.",
    metric1Title:"Total Dispatches",
    metric2Title:"Delayed Dispatches",
    metric3Title:"Avg Delay Time",
    metric4Title:"On-Time Rate",
    metric5Title:"Pending Dispatches",
    metric6Title:"Dispatch Efficiency",
    chart1Title:"Delay by Product Category",
    chart2Title:"On-Time vs Delayed",
    insightsTitle:"AI Operational Insights",
    tableTitle:"Recent Delayed Dispatches",
    chatbotTitle:"AI Operations Assistant"
  },

  hi:{
    dashboardTitle:"फैक्ट्री डिस्पैच इंटेलिजेंस डैशबोर्ड",
    dashboardSubtitle:"मुंबई प्लांट • लाइव मॉनिटरिंग",
    summaryTitle:"कुल डिस्पैच स्थिति: अच्छी",
    summaryText:"इस महीने 85% समय पर डिलीवरी प्राप्त हुई। संचालन स्थिर बना हुआ है।",
    metric1Title:"कुल डिस्पैच",
    metric2Title:"देरी वाले डिस्पैच",
    metric3Title:"औसत देरी समय",
    metric4Title:"समय पर डिलीवरी दर",
    metric5Title:"लंबित डिस्पैच",
    metric6Title:"डिस्पैच दक्षता",
    chart1Title:"उत्पाद श्रेणी अनुसार देरी",
    chart2Title:"समय पर बनाम देरी",
    insightsTitle:"AI संचालन अंतर्दृष्टि",
    tableTitle:"हाल के देरी वाले डिस्पैच",
    chatbotTitle:"AI संचालन सहायक"
  },

  gu:{
    dashboardTitle:"ફેક્ટરી ડિસ્પેચ ઇન્ટેલિજન્સ ડેશબોર્ડ",
    dashboardSubtitle:"મુંબઈ પ્લાન્ટ • લાઇવ મોનિટરિંગ",
    summaryTitle:"કુલ ડિસ્પેચ સ્થિતિ: સારી",
    summaryText:"આ મહિને 85% સમયસર ડિલિવરી પ્રાપ્ત થઈ. કામગીરી સ્થિર છે.",
    metric1Title:"કુલ ડિસ્પેચ",
    metric2Title:"વિલંબિત ડિસ્પેચ",
    metric3Title:"સરેરાશ વિલંબ સમય",
    metric4Title:"સમયસર ડિલિવરી દર",
    metric5Title:"બાકી ડિસ્પેચ",
    metric6Title:"ડિસ્પેચ કાર્યક્ષમતા",
    chart1Title:"ઉત્પાદન શ્રેણી મુજબ વિલંબ",
    chart2Title:"સમયસર વિરુદ્ધ વિલંબ",
    insightsTitle:"AI ઓપરેશનલ ઇનસાઇટ્સ",
    tableTitle:"તાજેતરના વિલંબિત ડિસ્પેચ",
    chatbotTitle:"AI ઓપરેશન સહાયક"
  }
};

function changeLanguage(lang){

  Object.keys(translations[lang]).forEach(id=>{

    const element = document.getElementById(id);

    if(element){
      element.innerText = translations[lang][id];
    }
  });
}

function updateClock(){

  const now = new Date();

  document.getElementById("liveTime")
  .innerHTML = now.toLocaleTimeString("en-IN") + " IST";
}

setInterval(updateClock,1000);
updateClock();

function animateValue(id,value,suffix=""){

  let start = 0;

  const element = document.getElementById(id);

  const timer = setInterval(()=>{

    start += value/40;

    if(start >= value){
      start = value;
      clearInterval(timer);
    }

    element.innerHTML =
    Math.floor(start) + suffix;

  },30);
}

animateValue("totalDispatches",1250);
animateValue("delayedDispatches",182);
animateValue("avgDelay",2," Days");
animateValue("onTimeRate",85,"%");
animateValue("pendingDispatches",47);
animateValue("dispatchEfficiency",92,"%");

const tableData = [
  {
    order:"ORD-10482",
    category:"Machinery",
    destination:"Pune",
    delay:"6 Days",
    status:"Critical"
  },
  {
    order:"ORD-10391",
    category:"Cement",
    destination:"Ahmedabad",
    delay:"4 Days",
    status:"Moderate"
  },
  {
    order:"ORD-10278",
    category:"Electronics",
    destination:"Bengaluru",
    delay:"5 Days",
    status:"Critical"
  }
];

function renderTable(data){

  const tableBody =
  document.getElementById("tableBody");

  tableBody.innerHTML = "";

  data.forEach(item=>{

    let statusClass =
    item.status.toLowerCase();

    tableBody.innerHTML += `

      <tr>
        <td>${item.order}</td>
        <td>${item.category}</td>
        <td>${item.destination}</td>
        <td>${item.delay}</td>
        <td>
          <span class="status ${statusClass}">
            ${item.status}
          </span>
        </td>
      </tr>
    `;
  });
}

renderTable(tableData);

new Chart(document.getElementById("barChart"),{

  type:"bar",

  data:{

    labels:[
      "Steel",
      "Cement",
      "Electronics",
      "Machinery",
      "Chemicals"
    ],

    datasets:[{

      label:"Delayed Dispatches",

      data:[38,52,29,41,22],

      backgroundColor:[
        "#58a6ff",
        "#ff6b6b",
        "#f5a623",
        "#3fb950",
        "#38d4c8"
      ]
    }]
  }
});

new Chart(document.getElementById("pieChart"),{

  type:"doughnut",

  data:{

    labels:["On-Time","Delayed"],

    datasets:[{

      data:[85,15],

      backgroundColor:[
        "#3fb950",
        "#ff6b6b"
      ]
    }]
  }
});

async function generateInsights(){

  const container =
  document.getElementById("aiInsights");

  try{

    const response = await fetch("/api/chat",{

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({

        prompt:`
        Generate 5 short operational insights for factory dispatch monitoring dashboard.
        `
      })
    });

    const data = await response.json();

    const text =
    data?.choices?.[0]?.message?.content ||
    "AI insights unavailable.";

    const lines = text
    .split("\n")
    .filter(line=>line.trim()!=="");

    container.innerHTML =
    lines.map(line=>`

      <div class="insight-item">
        ${line}
      </div>

    `).join("");

  }

  catch(error){

    container.innerHTML = `

      <div class="insight-item">
        AI insights unavailable currently.
      </div>
    `;
  }
}

generateInsights();

async function sendMessage(){

  const input =
  document.getElementById("chatInput");

  const message = input.value.trim();

  if(!message) return;

  const chatMessages =
  document.getElementById("chatMessages");

  chatMessages.innerHTML += `

    <div class="user-message">
      ${message}
    </div>
  `;

  input.value = "";

  try{

    const response = await fetch("/api/chat",{

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({

        prompt:`
        You are a factory operations AI assistant.

        User Question:
        ${message}
        `
      })
    });

    const data = await response.json();

    const reply =
    data?.choices?.[0]?.message?.content ||
    "Unable to generate response.";

    chatMessages.innerHTML += `

      <div class="bot-message">
        ${reply}
      </div>
    `;

    chatMessages.scrollTop =
    chatMessages.scrollHeight;

  }

  catch(error){

    chatMessages.innerHTML += `

      <div class="bot-message">
        AI assistant unavailable currently.
      </div>
    `;
  }
}

// =========================
// CHATBOT TOGGLE
// =========================

function toggleChatbot(){

  const chatbot =

  document.getElementById(
    "chatbotContainer"
  );

  chatbot.classList.toggle("active");
}

function askSuggestion(button){

  document.getElementById("chatInput")
  .value = button.innerText;

  sendMessage();
}

document
.getElementById("chatInput")
.addEventListener("keypress",function(e){

  if(e.key === "Enter"){
    sendMessage();
  }
});

