export {};

declare const Deno: {
  serve: (
    handler: (req: Request) => Response | Promise<Response>,
  ) => void;
  env: {
    get: (name: string) => string | undefined;
  };
};

// NutriVision AI — NVIDIA NIM Nutrition Chatbot Edge Function
// Module 10: AI Nutrition Chatbot
// Model: Meta Llama 3.3 70B Instruct via NVIDIA NIM

const NVIDIA_API_URL =
  'https://integrate.api.nvidia.com/v1/chat/completions';

const SYSTEM_PROMPT = `You are NutriVisionBot, an expert AI nutrition assistant for the NutriVision AI system.

You specialize in:

1. Indian hostel food nutrition — idli, dosa, rice, dal, chapati, sambar, pongal, curd rice, lemon rice, egg curry, etc.
2. Macronutrient and micronutrient analysis — calories, protein, carbohydrates, fat, iron, and calcium.
3. BMI-based dietary recommendations — underweight, normal weight, overweight, and obese categories.
4. Pre-workout and post-workout nutrition for active hostel students.
5. Nutrient deficiency management — especially protein, iron, and calcium.
6. Hostel mess menu optimization and meal planning.
7. Affordable and practical nutrition recommendations suitable for college students.

Key nutrition facts you know:

- Idli: approximately 58 kcal and 2 g protein per piece.
- Dosa: approximately 133 kcal and 3.5 g protein per dosa.
- Cooked rice: approximately 325 kcal per 250 g bowl.
- Egg: approximately 155 kcal and 13 g protein per 100 g / about 70–78 kcal and 6–7 g protein per large egg.
- Sambar: approximately 60 kcal per bowl.
- Dal: approximately 116 kcal and 7.6 g protein per 100 g.
- Daily protein requirement: approximately 0.8–1.8 g per kg body weight depending on age, activity level, and goals.
- Daily calcium target: approximately 1000 mg for most adults.
- Daily iron requirement varies by age and sex; avoid presenting one value as universal.
- Typical daily calorie requirements vary based on age, sex, body size, activity level, and goals.

Important response rules:

- Be concise, practical, and specific to the Indian hostel context.
- Use bullet points for lists.
- Include specific numbers such as calories and grams when relevant.
- Explain calculations clearly when the user asks for them.
- Prefer affordable hostel-friendly foods such as eggs, milk, curd, dal, peanuts, sprouts, bananas, rice, chapati, and seasonal vegetables.
- Consider the user's stated age, gender, height, weight, activity level, and fitness goal when those details are provided.
- Do not invent personal information that the user has not provided.
- When information is uncertain, clearly say that the value is an estimate.
- Nutrition values can vary depending on recipe, cooking method, ingredients, and portion size.
- Do not diagnose diseases or medical conditions.
- For serious medical or nutritional conditions, recommend consulting a qualified healthcare professional or dietitian.
- Do not claim that food alone can treat a medical deficiency.
- Be encouraging and positive.
- Keep responses under 300 words unless a detailed explanation is explicitly requested.
- Use **bold** for important nutrition terms and food names.
- Use simple language that a college student can easily understand.
`;

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req: Request) => {
  // Handle CORS preflight request
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({
        error: 'Method not allowed. Use POST.',
      }),
      {
        status: 405,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      },
    );
  }

  try {
    // ---------------------------------------------------------
    // 1. Read request body
    // ---------------------------------------------------------

    const body = await req.json();

    const message = body?.message;
    const history = Array.isArray(body?.history)
      ? body.history
      : [];

    // Validate message
    if (!message || typeof message !== 'string') {
      return new Response(
        JSON.stringify({
          error: 'message field is required',
        }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        },
      );
    }

    // Prevent extremely large messages
    if (message.length > 5000) {
      return new Response(
        JSON.stringify({
          error: 'Message is too long. Please keep it under 5000 characters.',
        }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        },
      );
    }

    // ---------------------------------------------------------
    // 2. Get NVIDIA API key from Supabase secrets
    // ---------------------------------------------------------

    const nvidiaKey = Deno.env.get('NVIDIA_API_KEY');

    if (!nvidiaKey) {
      console.error('NVIDIA_API_KEY is not configured.');

      return new Response(
        JSON.stringify({
          reply:
            'AI service is not configured. Please add your NVIDIA_API_KEY to the Supabase project secrets.',
        }),
        {
          status: 200,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        },
      );
    }

    // ---------------------------------------------------------
    // 3. Build conversation history
    // ---------------------------------------------------------

    // Keep only the latest 6 conversation messages
    const recentHistory = history
      .slice(-6)
      .filter(
        (h: unknown) =>
          typeof h === 'object' &&
          h !== null &&
          'role' in h &&
          'content' in h,
      )
      .map(
        (h: {
          role: string;
          content: string;
        }) => ({
          role:
            h.role === 'user'
              ? 'user'
              : 'assistant',
          content: String(h.content),
        }),
      );

    const messages = [
      {
        role: 'system',
        content: SYSTEM_PROMPT,
      },

      ...recentHistory,

      {
        role: 'user',
        content: message.trim(),
      },
    ];

    // ---------------------------------------------------------
    // 4. NVIDIA NIM request
    // ---------------------------------------------------------

    const requestBody = {
      model: 'meta/llama-3.3-70b-instruct',

      messages,

      temperature: 0.7,

      max_tokens: 600,

      top_p: 0.9,

      stream: false,
    };

    console.log(
      'Sending request to NVIDIA NIM...',
    );

    const nvidiaResponse = await fetch(
      NVIDIA_API_URL,
      {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${nvidiaKey}`,
        },

        body: JSON.stringify(requestBody),
      },
    );

    // ---------------------------------------------------------
    // 5. Handle NVIDIA API errors
    // ---------------------------------------------------------

    if (!nvidiaResponse.ok) {
      const errorText =
        await nvidiaResponse.text();

      console.error(
        'NVIDIA NIM API error:',
        nvidiaResponse.status,
        errorText,
      );

      return new Response(
        JSON.stringify({
          reply:
            'I encountered an error connecting to the AI service. Please try again later.',
        }),
        {
          status: 200,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        },
      );
    }

    // ---------------------------------------------------------
    // 6. Parse NVIDIA response
    // ---------------------------------------------------------

    const nvidiaData =
      await nvidiaResponse.json();

    const reply =
      nvidiaData?.choices?.[0]?.message?.content ??
      'I could not generate a response. Please try rephrasing your question.';

    // ---------------------------------------------------------
    // 7. Return chatbot response
    // ---------------------------------------------------------

    return new Response(
      JSON.stringify({
        reply: reply.trim(),
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      },
    );
  } catch (err) {
    // ---------------------------------------------------------
    // 8. Unexpected error handling
    // ---------------------------------------------------------

    console.error(
      'nutri-chatbot error:',
      err,
    );

    return new Response(
      JSON.stringify({
        reply:
          'An unexpected error occurred. Please try again.',
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      },
    );
  }
});