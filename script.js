// KPI DATA

const kpiData = {

  totalDispatches:1250,
  delayedDispatches:182,
  avgDelay:2.4,
  onTimeRate:85,
  pendingDispatches:47,
  dispatchEfficiency:92,
  criticalDelays:23,
  avgProcessingTime:4.2
};

// CATEGORY DATA

const categoryData = {

  labels:[
    "Steel",
    "Cement",
    "Electronics",
    "Machinery",
    "Chemicals"
  ],

  delayed:[38,52,29,41,22],

  total:[310,275,240,195,230]
};

// MONTHLY DATA

const monthlyData = {

  labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],

  total:[92,88,105,98,112,120,108,115,130,118,102,62],

  delayed:[14,11,18,15,19,22,16,20,24,21,14,8]
};

// TABLE DATA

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
  },

  {
    order:"ORD-10188",
    category:"Steel",
    destination:"Delhi",
    delay:"3 Days",
    status:"Moderate"
  },

  {
    order:"ORD-10142",
    category:"Chemicals",
    destination:"Mumbai",
    delay:"2 Days",
    status:"Minor"
  }
];

// LIVE CLOCK

function updateClock(){

  const now = new Date();

  document.getElementById("liveTime").innerHTML =
  now.toLocaleTimeString("en-IN") + " IST";
}

setInterval(updateClock,1000);

updateClock();

// COUNTER ANIMATION

function animateValue(id,value,suffix=""){

  let start = 0;

  const duration = 1500;

  const increment = value / (duration / 16);

  const element = document.getElementById(id);

  const timer = setInterval(()=>{

    start += increment;

    if(start >= value){

      start = value;

      clearInterval(timer);
    }

    element.innerHTML =

      (typeof value === "number" && value % 1 !== 0)

      ? start.toFixed(1) + suffix

      : Math.floor(start) + suffix;

  },16);
}

// KPI RENDER

animateValue("totalDispatches",1250);
animateValue("delayedDispatches",182);
animateValue("avgDelay",2.4," Days");
animateValue("onTimeRate",85,"%");
animateValue("pendingDispatches",47);
animateValue("dispatchEfficiency",92,"%");
animateValue("criticalDelays",23);
animateValue("avgProcessingTime",4.2," hrs");

// BAR CHART

new Chart(document.getElementById("barChart"),{

  type:"bar",

  data:{

    labels:categoryData.labels,

    datasets:[

      {
        label:"Delayed Dispatches",

        data:categoryData.delayed,

        backgroundColor:"#ff6b6b",

        borderRadius:8
      },

      {
        label:"Total Dispatches",

        data:categoryData.total,

        backgroundColor:"#58a6ff",

        borderRadius:8
      }
    ]
  },

  options:{

    responsive:true,

    plugins:{
      legend:{
        labels:{
          color:"#e6edf3"
        }
      }
    },

    scales:{

      y:{
        ticks:{
          color:"#8b949e"
        },
        grid:{
          color:"rgba(255,255,255,0.05)"
        }
      },

      x:{
        ticks:{
          color:"#8b949e"
        },
        grid:{
          color:"rgba(255,255,255,0.05)"
        }
      }
    }
  }
});

// PIE CHART

new Chart(document.getElementById("pieChart"),{

  type:"doughnut",

  data:{

    labels:["On-Time","Delayed"],

    datasets:[{

      data:[1068,182],

      backgroundColor:[
        "#3fb950",
        "#ff6b6b"
      ]
    }]
  },

  options:{

    responsive:true,

    plugins:{
      legend:{
        labels:{
          color:"#e6edf3"
        }
      }
    }
  }
});

// LINE CHART

new Chart(document.getElementById("lineChart"),{

  type:"line",

  data:{

    labels:monthlyData.labels,

    datasets:[

      {
        label:"Total Dispatches",

        data:monthlyData.total,

        borderColor:"#58a6ff",

        backgroundColor:"rgba(88,166,255,0.15)",

        tension:0.4,

        fill:true
      },

      {
        label:"Delayed Dispatches",

        data:monthlyData.delayed,

        borderColor:"#ff6b6b",

        backgroundColor:"rgba(255,107,107,0.12)",

        tension:0.4,

        fill:true
      }
    ]
  },

  options:{

    responsive:true,

    plugins:{
      legend:{
        labels:{
          color:"#e6edf3"
        }
      }
    },

    scales:{

      y:{
        ticks:{
          color:"#8b949e"
        },
        grid:{
          color:"rgba(255,255,255,0.05)"
        }
      },

      x:{
        ticks:{
          color:"#8b949e"
        },
        grid:{
          color:"rgba(255,255,255,0.05)"
        }
      }
    }
  }
});

// TABLE

function renderTable(data){

  const tableBody =
  document.getElementById("tableBody");

  tableBody.innerHTML = "";

  data.forEach(item=>{

    let statusClass = "";

    if(item.status==="Critical"){
      statusClass="critical";
    }

    else if(item.status==="Moderate"){
      statusClass="moderate";
    }

    else{
      statusClass="minor";
    }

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

// SEARCH

document.getElementById("searchInput")
.addEventListener("keyup",function(){

  const value =
  this.value.toLowerCase();

  const filtered = tableData.filter(item=>

    item.order.toLowerCase().includes(value) ||
    item.category.toLowerCase().includes(value) ||
    item.destination.toLowerCase().includes(value)
  );

  renderTable(filtered);
});

// THEME TOGGLE

const themeBtn =
document.getElementById("themeToggle");

themeBtn.addEventListener("click",()=>{

  const html =
  document.documentElement;

  if(html.getAttribute("data-theme")==="dark"){

    html.setAttribute("data-theme","light");

    document.body.style.background="#f3f4f6";

    themeBtn.innerHTML="☾";
  }

  else{

    html.setAttribute("data-theme","dark");

    document.body.style.background="#0d1117";

    themeBtn.innerHTML="☀";
  }
});

// AI INSIGHTS

async function generateInsights(){

  const insightsContainer =
  document.getElementById("aiInsights");

  const prompt = `
  
  Analyze this factory dispatch dashboard data and generate 6 short operational insights for factory owners.

  KPI Data:
  - Total Dispatches: 1250
  - Delayed Dispatches: 182
  - Avg Delay: 2.4 days
  - On-Time Rate: 85%
  - Pending Dispatches: 47
  - Dispatch Efficiency: 92%
  - Critical Delays: 23

  Category Delays:
  - Steel: 38
  - Cement: 52
  - Electronics: 29
  - Machinery: 41
  - Chemicals: 22

  Generate concise bullet point insights only.
  `;

  try{

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {

        method:"POST",

        headers:{

          "Authorization":
          "Bearer YOUR_OPENROUTER_API_KEY",

          "Content-Type":"application/json"
        },

        body:JSON.stringify({

          model:"openai/gpt-3.5-turbo",

          messages:[
            {
              role:"user",
              content:prompt
            }
          ]
        })
      }
    );

    const data = await response.json();

    const text =
    data.choices[0].message.content;

    const lines = text
      .split("\n")
      .filter(line => line.trim() !== "");

    insightsContainer.innerHTML =

      lines.map(line =>

        `<div class="insight-item">${line}</div>`

      ).join("");

  }

  catch(error){

    console.error(error);

    insightsContainer.innerHTML =

    `<div class="insight-item">
      Unable to generate AI insights currently.
    </div>`;
  }
}

generateInsights();