// =========================
// TRANSLATIONS
// =========================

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

// =========================
// LANGUAGE CHANGE
// =========================

function changeLanguage(lang){

  Object.keys(translations[lang]).forEach(id=>{

    const element =
    document.getElementById(id);

    if(element){

      element.innerText =
      translations[lang][id];
    }
  });
}

// =========================
// LIVE CLOCK
// =========================

function updateClock(){

  const now = new Date();

  document.getElementById("liveTime")
  .innerHTML =

  now.toLocaleTimeString("en-IN")
  + " IST";
}

setInterval(updateClock,1000);

updateClock();

// =========================
// KPI ANIMATION
// =========================

function animateValue(id,value,suffix=""){

  let start = 0;

  const element =
  document.getElementById(id);

  const timer = setInterval(()=>{

    start += value / 40;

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

// =========================
// TABLE DATA
// =========================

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

// =========================
// TABLE RENDER
// =========================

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

// =========================
// CHARTS
// =========================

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
      ],

      borderRadius:8
    }]
  },

  options:{
    responsive:true
  }
});

new Chart(document.getElementById("pieChart"),{

  type:"doughnut",

  data:{

    labels:[
      "On-Time",
      "Delayed"
    ],

    datasets:[{

      data:[85,15],

      backgroundColor:[
        "#3fb950",
        "#ff6b6b"
      ]
    }]
  },

  options:{
    responsive:true
  }
});

// =========================
// AI INSIGHTS
// =========================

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

        Generate 5 short professional operational insights
        for a factory dispatch monitoring dashboard.

        Keep output clean and readable.
        Avoid markdown symbols.

        Dashboard Data:

        - Total Dispatches: 1250
        - Delayed Dispatches: 182
        - Avg Delay: 2 Days
        - On-Time Rate: 85%
        - Pending Dispatches: 47
        - Dispatch Efficiency: 92%

        Category Delays:
        - Steel: 38
        - Cement: 52
        - Electronics: 29
        - Machinery: 41
        - Chemicals: 22

        `
      })
    });

    const data = await response.json();

    let text =

    data?.choices?.[0]?.message?.content ||

    "AI insights unavailable.";

    // CLEAN MARKDOWN

    text = text

    .replace(/\*\*/g,"")
    .replace(/##/g,"")
    .replace(/#/g,"")
    .replace(/\*/g,"•");

    const lines = text

    .split("\n")

    .filter(line=>line.trim() !== "");

    container.innerHTML =

    lines.map(line=>`

      <div class="insight-item">

        ${line}

      </div>

    `).join("");

  }

  catch(error){

    console.error(error);

    container.innerHTML = `

      <div class="insight-item">

        AI insights unavailable currently.

      </div>
    `;
  }
}

generateInsights();

// =========================
// CHATBOT
// =========================

async function sendMessage(){

  const input =
  document.getElementById("chatInput");

  const message =
  input.value.trim();

  if(!message) return;

  const lowerMessage =
  message.toLowerCase();

  // =========================
  // DOMAIN KEYWORDS
  // =========================

  const domainKeywords = [

    "dispatch",
    "factory",
    "delay",
    "shipment",
    "delivery",
    "inventory",
    "operations",
    "logistics",
    "warehouse",
    "transport",
    "efficiency",
    "pending",
    "orders",
    "supply chain",
    "dispatches",
    "plant",
    "stock"
  ];

  // =========================
  // BLOCKED KEYWORDS
  // =========================

  const blockedKeywords = [

    "code",
    "coding",
    "programming",
    "python",
    "java",
    "javascript",
    "c++",
    "html",
    "css",
    "react",
    "node",
    "sql",
    "fibonacci",
    "algorithm",
    "array",
    "binary tree",
    "linked list",
    "machine learning",
    "deep learning",
    "logistic regression",
    "regression",
    "neural network",
    "math",
    "physics",
    "chemistry",
    "ipl",
    "movie",
    "song",
    "anime",
    "cricket",
    "football",
    "who won",
    "tutorial",
    "homework"
  ];

  // =========================
  // CHECK DOMAIN MATCH
  // =========================

  const hasDomainKeyword =

  domainKeywords.some(keyword=>

    lowerMessage.includes(keyword)
  );

  // =========================
  // CHECK BLOCKED CONTENT
  // =========================

  const hasBlockedKeyword =

  blockedKeywords.some(keyword=>

    lowerMessage.includes(keyword)
  );

  // =========================
  // GUARDRAIL LOGIC
  // =========================

  if(!hasDomainKeyword || hasBlockedKeyword){

    const chatMessages =
    document.getElementById("chatMessages");

    chatMessages.innerHTML += `

      <div class="user-message">

        ${message}

      </div>

      <div class="bot-message">

        I can only assist with factory dispatch,
        logistics, inventory, shipment,
        operational efficiency, and dashboard-related queries.

      </div>
    `;

    input.value = "";

    chatMessages.scrollTop =
    chatMessages.scrollHeight;

    return;
  }

  // =========================
  // CONTINUE NORMAL FLOW
  // =========================

  const chatMessages =
  document.getElementById("chatMessages");

  // USER MESSAGE

  chatMessages.innerHTML += `

    <div class="user-message">

      ${message}

    </div>
  `;

  input.value = "";

  // LOADING

  chatMessages.innerHTML += `

    <div class="bot-message" id="loadingMessage">

      Thinking...

    </div>
  `;

  chatMessages.scrollTop =
  chatMessages.scrollHeight;

  try{

    const response = await fetch("/api/chat",{

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({

        prompt:`

        You are an AI-powered
        factory operations assistant.

        STRICT RULES:

        - ONLY answer factory/logistics/dispatch questions.
        - NEVER answer coding/programming/general knowledge questions.
        - Keep responses concise and professional.
        - Avoid markdown formatting.

        Dashboard Data:

        - Total Dispatches: 1250
        - Delayed Dispatches: 182
        - Avg Delay Time: 2 Days
        - On-Time Rate: 85%
        - Pending Dispatches: 47
        - Dispatch Efficiency: 92%

        Category Delays:
        - Steel: 38
        - Cement: 52
        - Electronics: 29
        - Machinery: 41
        - Chemicals: 22

        User Question:
        ${message}

        `
      })
    });

    const data = await response.json();

    document
    .getElementById("loadingMessage")
    ?.remove();

    let reply =

    data?.choices?.[0]?.message?.content ||

    "Unable to generate response.";

    // CLEAN RESPONSE

    reply = reply

    .replace(/\*\*/g,"")
    .replace(/##/g,"")
    .replace(/#/g,"")
    .replace(/\*/g,"•");

    chatMessages.innerHTML += `

      <div class="bot-message">

        ${reply}

      </div>
    `;

    chatMessages.scrollTop =
    chatMessages.scrollHeight;

  }

  catch(error){

    console.error(error);

    document
    .getElementById("loadingMessage")
    ?.remove();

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

// =========================
// SUGGESTION BUTTONS
// =========================

function askSuggestion(button){

  document.getElementById("chatInput")
  .value = button.innerText;

  sendMessage();
}
// =========================
// ENTER KEY SUPPORT
// =========================

document
.getElementById("chatInput")
.addEventListener("keypress",function(e){

  if(e.key === "Enter"){

    sendMessage();
  }
});

// =========================
// CHAT SIZE TOGGLE
// =========================

function toggleChatSize(){

  const chatbot = document.querySelector(
    ".chatbot-container"
  );

  const resizeBtn = document.querySelector(
    ".resize-chat-btn"
  );

  if(!chatbot) return;

  chatbot.classList.toggle(
    "expanded"
  );

  // CHANGE ICON

  if(
    chatbot.classList.contains(
      "expanded"
    )
  ){

    resizeBtn.innerHTML = "🗗";

  }else{

    resizeBtn.innerHTML = "⤢";
  }
}
;