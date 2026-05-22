export default async function handler(req, res) {

  // CORS

  res.setHeader(
    'Access-Control-Allow-Origin',
    '*'
  );

  res.setHeader(
    'Access-Control-Allow-Methods',
    'POST'
  );

  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type'
  );

  // OPTIONS

  if(req.method === 'OPTIONS') {

    return res.status(200).end();
  }

  // ONLY POST

  if(req.method !== 'POST') {

    return res.status(405).json({

      error:'Method not allowed'
    });
  }

  try {

    const { prompt } = req.body;

    // VALIDATION

    if(!prompt){

      return res.status(400).json({

        error:'Prompt is required'
      });
    }

    // OPENROUTER REQUEST

    const response = await fetch(

      'https://openrouter.ai/api/v1/chat/completions',

      {

        method:'POST',

        headers:{

          'Authorization':
          `Bearer ${process.env.OPENROUTER_API_KEY}`,

          'Content-Type':'application/json',

          'HTTP-Referer':
          'https://factory-dispatch-dashboard.vercel.app',

          'X-Title':
          'Factory Dispatch Dashboard'
        },

        body:JSON.stringify({

          model:
          'meta-llama/llama-3-8b-instruct',

          messages:[
            {
              role:'user',
              content:prompt
            }
          ]
        })
      }
    );

    const data = await response.json();

    // DEBUG LOG

    console.log(data);

    // SEND RESPONSE

    return res.status(200).json(data);

  }

  catch(error){

    console.error(error);

    return res.status(500).json({

      error:'Internal Server Error',

      details:error.message
    });
  }
}