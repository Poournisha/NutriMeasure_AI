// NutriVision AI — NVIDIA NIM Vision Food Detection Edge Function
// Full 150-food coverage with alias map + structured category prompt

const NVIDIA_API_URL =
  'https://integrate.api.nvidia.com/v1/chat/completions';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
};

// ── Canonical food list ────────────────────────────────────────────────────────

const KNOWN_FOODS = [
  'Idli', 'Dosa', 'Masala Dosa', 'Pongal', 'Ven Pongal', 'Upma', 'Poori',
  'Chapati', 'Parotta', 'Idiyappam', 'Appam', 'Puttu', 'Vada', 'Uttapam',
  'Rava Dosa', 'Poha',

  'Rice', 'White Rice', 'Sambar Rice', 'Lemon Rice', 'Tomato Rice',
  'Tamarind Rice', 'Coconut Rice', 'Curd Rice', 'Vegetable Biryani',
  'Egg Biryani', 'Chicken Biryani', 'Fried Rice', 'Jeera Rice',

  'Sambar', 'Rasam', 'Vegetable Kurma', 'Mixed Vegetables', 'Potato Curry',
  'Brinjal Curry', 'Drumstick Sambar', 'Kara Kuzhambu', 'Mor Kuzhambu',
  'Dal', 'Channa Masala', 'Rajma Curry',

  'Potato', 'Onion', 'Tomato', 'Carrot', 'Beans', 'Beetroot', 'Cabbage',
  'Cauliflower', 'Green Peas', 'Brinjal', 'Ladies Finger', 'Pumpkin',
  'Bottle Gourd', 'Ridge Gourd', 'Snake Gourd', 'Bitter Gourd',
  'Drumstick', 'Raw Banana', 'Capsicum', 'Spinach', 'Radish', 'Turnip',
  'Mushroom', 'Sweet Corn',

  'Beans Poriyal', 'Carrot Poriyal', 'Beetroot Poriyal', 'Cabbage Poriyal',
  'Potato Fry', 'Ladies Finger Fry', 'Raw Banana Fry',

  'Boiled Egg', 'Omelette', 'Egg Curry', 'Egg', 'Chicken Curry',
  'Chicken Fry', 'Fish Fry', 'Fish Curry', 'Paneer',
  'Paneer Butter Masala', 'Paneer Curry', 'Soya Chunks Curry',
  'Green Gram Sundal', 'Chickpea Sundal', 'Black Channa',

  'Coconut Chutney', 'Tomato Chutney', 'Mint Chutney', 'Onion Chutney',
  'Peanut Chutney', 'Pickle', 'Papad', 'Curd', 'Buttermilk',

  'Banana', 'Apple', 'Orange', 'Sweet Lime', 'Papaya', 'Watermelon',
  'Pineapple', 'Guava', 'Grapes', 'Mango', 'Pomegranate', 'Sapota',

  'Milk', 'Tea', 'Coffee', 'Lemon Juice', 'Fresh Lime Soda',

  'Samosa', 'Bajji', 'Bonda', 'Pakoda', 'Murukku', 'Mixture', 'Sundal',
  'Biscuit',

  'Kesari', 'Payasam', 'Gulab Jamun', 'Laddu', 'Ice Cream',
  'Sweet Pongal', 'Rava Kesari',
];

// ── Alias map ─────────────────────────────────────────────────────────────────

const ALIASES: Record<string, string> = {
  // Breakfast
  'idly': 'Idli',
  'steamed rice cake': 'Idli',
  'rice cake': 'Idli',

  'plain dosa': 'Dosa',
  'crispy dosa': 'Dosa',
  'paper dosa': 'Dosa',
  'set dosa': 'Dosa',

  'masala dosai': 'Masala Dosa',
  'stuffed dosa': 'Masala Dosa',

  'khichdi': 'Pongal',
  'ven pongal': 'Ven Pongal',
  'khara pongal': 'Ven Pongal',

  'sooji upma': 'Upma',
  'rava upma': 'Upma',
  'semolina upma': 'Upma',

  'puri': 'Poori',
  'bhatura': 'Poori',

  'roti': 'Chapati',
  'phulka': 'Chapati',
  'chappathi': 'Chapati',
  'wheat roti': 'Chapati',
  'flatbread': 'Chapati',
  'flat bread': 'Chapati',
  'naan': 'Chapati',

  'porotta': 'Parotta',
  'malabar parotta': 'Parotta',
  'layered bread': 'Parotta',

  'string hoppers': 'Idiyappam',
  'rice noodles': 'Idiyappam',

  'hoppers': 'Appam',
  'bowl shaped pancake': 'Appam',

  'rice puttu': 'Puttu',
  'steamed cylinders': 'Puttu',

  'medu vada': 'Vada',
  'medhu vadai': 'Vada',
  'vadai': 'Vada',
  'urad dal vada': 'Vada',

  'oothapam': 'Uttapam',
  'thick pancake': 'Uttapam',
  'onion uttapam': 'Uttapam',

  'rava dosai': 'Rava Dosa',
  'semolina dosa': 'Rava Dosa',
  'crispy rava dosa': 'Rava Dosa',

  'aval': 'Poha',
  'flattened rice': 'Poha',
  'beaten rice': 'Poha',

  // Rice
  'plain rice': 'Rice',
  'steamed rice': 'Rice',
  'boiled rice': 'Rice',
  'cooked rice': 'Rice',

  'basmati rice': 'Jeera Rice',

  'puliyodarai': 'Tamarind Rice',
  'puliyodharai': 'Tamarind Rice',
  'tamarind rice': 'Tamarind Rice',
  'puli sadam': 'Tamarind Rice',

  'thengai sadam': 'Coconut Rice',
  'coconut sadam': 'Coconut Rice',

  'elumichai sadam': 'Lemon Rice',
  'chitranna': 'Lemon Rice',

  'thakkali sadam': 'Tomato Rice',
  'tomato bath': 'Tomato Rice',

  'thayir sadam': 'Curd Rice',
  'curd sadam': 'Curd Rice',
  'yogurt rice': 'Curd Rice',

  'sambar sadam': 'Sambar Rice',

  'veg biryani': 'Vegetable Biryani',
  'vegetable dum biryani': 'Vegetable Biryani',

  'egg dum biryani': 'Egg Biryani',

  'chicken dum biryani': 'Chicken Biryani',
  'chicken biriyani': 'Chicken Biryani',
  'biriyani': 'Chicken Biryani',

  'veg fried rice': 'Fried Rice',
  'egg fried rice': 'Fried Rice',
  'chinese fried rice': 'Fried Rice',

  'cumin rice': 'Jeera Rice',
  'zeera rice': 'Jeera Rice',

  // Curries
  'sambar curry': 'Sambar',
  'dal sambar': 'Sambar',
  'lentil stew': 'Sambar',
  'sambhar': 'Sambar',

  'pepper water': 'Rasam',
  'tomato rasam': 'Rasam',
  'rasam soup': 'Rasam',

  'korma': 'Vegetable Kurma',
  'kurma': 'Vegetable Kurma',
  'white kurma': 'Vegetable Kurma',

  'mixed veg curry': 'Mixed Vegetables',
  'vegetable curry': 'Mixed Vegetables',
  'kootu': 'Mixed Vegetables',

  'aloo curry': 'Potato Curry',
  'potato masala': 'Potato Curry',
  'aloo masala': 'Potato Curry',

  'kathirikkai curry': 'Brinjal Curry',
  'eggplant curry': 'Brinjal Curry',
  'baingan curry': 'Brinjal Curry',

  'murungakkai sambar': 'Drumstick Sambar',

  'kuzhambu': 'Kara Kuzhambu',
  'puli kuzhambu': 'Kara Kuzhambu',
  'spicy gravy': 'Kara Kuzhambu',

  'mor curry': 'Mor Kuzhambu',
  'buttermilk curry': 'Mor Kuzhambu',

  'dhal': 'Dal',
  'paruppu': 'Dal',
  'lentil curry': 'Dal',
  'lentils': 'Dal',
  'toor dal': 'Dal',
  'moong dal': 'Dal',

  'chole': 'Channa Masala',
  'chana masala': 'Channa Masala',
  'chickpea masala': 'Channa Masala',

  'rajma': 'Rajma Curry',
  'kidney bean curry': 'Rajma Curry',

  // Vegetables
  'aloo': 'Potato',
  'aalu': 'Potato',
  'urulaikizhangu': 'Potato',

  'vengayam': 'Onion',
  'pyaaz': 'Onion',

  'thakkali': 'Tomato',

  'french beans': 'Beans',
  'green beans': 'Beans',

  'chukandar': 'Beetroot',

  'band gobi': 'Cabbage',
  'muttaikose': 'Cabbage',

  'gobi': 'Cauliflower',
  'phool gobi': 'Cauliflower',

  'matar': 'Green Peas',
  'peas': 'Green Peas',

  'eggplant': 'Brinjal',
  'aubergine': 'Brinjal',
  'baingan': 'Brinjal',
  'kathirikkai': 'Brinjal',

  'okra': 'Ladies Finger',
  'bhindi': 'Ladies Finger',
  'vendakkai': 'Ladies Finger',

  'kaddu': 'Pumpkin',
  'poosanikai': 'Pumpkin',

  'lauki': 'Bottle Gourd',
  'doodhi': 'Bottle Gourd',
  'sorakkai': 'Bottle Gourd',

  'turai': 'Ridge Gourd',
  'peerkangai': 'Ridge Gourd',

  'padwal': 'Snake Gourd',
  'podalangai': 'Snake Gourd',

  'karela': 'Bitter Gourd',
  'pavakkai': 'Bitter Gourd',

  'murungakkai': 'Drumstick',
  'moringa': 'Drumstick',

  'raw plantain': 'Raw Banana',
  'vazhakkai': 'Raw Banana',
  'plantain': 'Raw Banana',

  'bell pepper': 'Capsicum',
  'shimla mirch': 'Capsicum',

  'keerai': 'Spinach',
  'palak': 'Spinach',
  'spinach leaves': 'Spinach',

  'mooli': 'Radish',

  'corn': 'Sweet Corn',
  'maize': 'Sweet Corn',
  'bhutta': 'Sweet Corn',

  // Poriyal
  'beans stir fry': 'Beans Poriyal',
  'beans sabzi': 'Beans Poriyal',

  'carrot stir fry': 'Carrot Poriyal',
  'carrot sabzi': 'Carrot Poriyal',

  'beetroot stir fry': 'Beetroot Poriyal',

  'cabbage stir fry': 'Cabbage Poriyal',
  'cabbage sabzi': 'Cabbage Poriyal',

  'potato stir fry': 'Potato Fry',
  'aloo fry': 'Potato Fry',
  'potato roast': 'Potato Fry',

  'okra fry': 'Ladies Finger Fry',
  'bhindi fry': 'Ladies Finger Fry',
  'vendakkai fry': 'Ladies Finger Fry',

  'raw banana fry': 'Raw Banana Fry',
  'vazhakkai fry': 'Raw Banana Fry',

  // Protein
  'hard boiled egg': 'Boiled Egg',
  'hard-boiled egg': 'Boiled Egg',
  'boiled eggs': 'Boiled Egg',

  'scrambled eggs': 'Omelette',
  'egg fry': 'Omelette',
  'fried egg': 'Omelette',

  'egg masala': 'Egg Curry',
  'muttai curry': 'Egg Curry',

  'egg': 'Egg',
  'muttai': 'Egg',

  'chicken masala': 'Chicken Curry',
  'murgh curry': 'Chicken Curry',
  'chicken gravy': 'Chicken Curry',

  'fried chicken': 'Chicken Fry',
  'chicken 65': 'Chicken Fry',
  'crispy chicken': 'Chicken Fry',

  'fish fry pieces': 'Fish Fry',
  'fried fish': 'Fish Fry',

  'fish gravy': 'Fish Curry',
  'fish masala': 'Fish Curry',
  'meen curry': 'Fish Curry',

  'cottage cheese': 'Paneer',

  'butter paneer': 'Paneer Butter Masala',
  'paneer makhani': 'Paneer Butter Masala',
  'makhani paneer': 'Paneer Butter Masala',

  'paneer masala': 'Paneer Curry',

  'soya curry': 'Soya Chunks Curry',
  'soya chunks': 'Soya Chunks Curry',
  'meal maker curry': 'Soya Chunks Curry',

  'green gram': 'Green Gram Sundal',
  'moong sundal': 'Green Gram Sundal',
  'moong': 'Green Gram Sundal',

  'white channa sundal': 'Chickpea Sundal',
  'kabuli channa': 'Chickpea Sundal',

  'black chickpea': 'Black Channa',
  'kala channa': 'Black Channa',
  'kondakadalai': 'Black Channa',

  // Side dishes
  'white chutney': 'Coconut Chutney',
  'thengai chutney': 'Coconut Chutney',
  'coconut dip': 'Coconut Chutney',

  'thakkali chutney': 'Tomato Chutney',
  'red chutney': 'Tomato Chutney',

  'pudina chutney': 'Mint Chutney',
  'green chutney': 'Mint Chutney',

  'vengayam chutney': 'Onion Chutney',

  'groundnut chutney': 'Peanut Chutney',

  'achar': 'Pickle',
  'mango pickle': 'Pickle',
  'oorugai': 'Pickle',

  'appalam': 'Papad',
  'papadum': 'Papad',
  'pappadam': 'Papad',

  'dahi': 'Curd',
  'yogurt': 'Curd',
  'yoghurt': 'Curd',
  'thayir': 'Curd',

  'chaas': 'Buttermilk',
  'lassi': 'Buttermilk',
  'moru': 'Buttermilk',
  'butter milk': 'Buttermilk',

  // Fruits
  'chikoo': 'Sapota',
  'chiku': 'Sapota',
  'naseberry': 'Sapota',

  'mosambi': 'Sweet Lime',
  'sweet lemon': 'Sweet Lime',

  'watermelon slice': 'Watermelon',

  'grape': 'Grapes',
  'green grapes': 'Grapes',
  'black grapes': 'Grapes',

  'alphonso mango': 'Mango',
  'raw mango': 'Mango',

  'anar': 'Pomegranate',

  // Drinks
  'chai': 'Tea',
  'masala chai': 'Tea',
  'milk tea': 'Tea',

  'filter coffee': 'Coffee',
  'south indian coffee': 'Coffee',

  'nimbu pani': 'Lemon Juice',
  'lemon water': 'Lemon Juice',

  'lime soda': 'Fresh Lime Soda',
  'soda lime': 'Fresh Lime Soda',

  // Snacks
  'vegetable samosa': 'Samosa',
  'aloo samosa': 'Samosa',

  'bajia': 'Bajji',
  'bhajji': 'Bajji',
  'bhajia': 'Bajji',
  'fritter': 'Bajji',
  'fritters': 'Bajji',

  'potato bonda': 'Bonda',
  'aloo bonda': 'Bonda',

  'pakora': 'Pakoda',
  'bhajiyas': 'Pakoda',
  'vegetable pakora': 'Pakoda',

  'chakli': 'Murukku',
  'muruku': 'Murukku',

  'namkeen': 'Mixture',
  'chivda': 'Mixture',

  'boiled sundal': 'Sundal',
  'channa sundal': 'Sundal',

  'cookies': 'Biscuit',
  'crackers': 'Biscuit',

  // Desserts
  'sooji halwa': 'Kesari',
  'suji halwa': 'Kesari',
  'sheera': 'Kesari',
  'halwa': 'Kesari',
  'kesari bath': 'Kesari',

  'rava halwa': 'Rava Kesari',
  'semolina halwa': 'Rava Kesari',

  'kheer': 'Payasam',
  'rice kheer': 'Payasam',
  'vermicelli payasam': 'Payasam',

  'jamun': 'Gulab Jamun',
  'gulab jamun sweet': 'Gulab Jamun',

  'laddoo': 'Laddu',
  'modak': 'Laddu',
  'besan laddu': 'Laddu',

  'kulfi': 'Ice Cream',
  'ice cream scoop': 'Ice Cream',

  'sakkarai pongal': 'Sweet Pongal',
  'chakkara pongal': 'Sweet Pongal',
  'sweet pongal': 'Sweet Pongal',
};

// ── Food resolver ──────────────────────────────────────────────────────────────

function resolveFood(modelName: string): string | null {
  const lower = modelName.toLowerCase().trim();

  // 1. Alias
  if (ALIASES[lower]) {
    return ALIASES[lower];
  }

  // 2. Exact match
  const exact = KNOWN_FOODS.find(
    (food) => food.toLowerCase() === lower
  );

  if (exact) {
    return exact;
  }

  // 3. Model output contains canonical name
  const contained = KNOWN_FOODS.find(
    (food) => lower.includes(food.toLowerCase())
  );

  if (contained) {
    return contained;
  }

  // 4. Canonical name contains model output
  const reverse = KNOWN_FOODS.find(
    (food) => food.toLowerCase().includes(lower)
  );

  if (reverse) {
    return reverse;
  }

  // 5. Word overlap
  const modelWords = lower
    .split(/\s+/)
    .filter((word) => word.length > 2);

  let best: string | null = null;
  let bestScore = 0;

  for (const known of KNOWN_FOODS) {
    const knownWords = known.toLowerCase().split(/\s+/);

    const score = modelWords.filter(
      (word) => knownWords.includes(word)
    ).length;

    if (score > bestScore) {
      bestScore = score;
      best = known;
    }
  }

  if (bestScore > 0) {
    return best;
  }

  return null;
}

// ── Detection prompt ──────────────────────────────────────────────────────────

const DETECTION_PROMPT = `
You are an expert Indian food recognition AI.

Carefully scan the ENTIRE image.

Identify ALL visible food items, including items in:
- plates
- bowls
- cups
- containers
- lunch boxes
- trays

Use ONLY the canonical food names provided below.

BREAKFAST:
Idli, Dosa, Masala Dosa, Pongal, Ven Pongal, Upma, Poori, Chapati,
Parotta, Idiyappam, Appam, Puttu, Vada, Uttapam, Rava Dosa, Poha

RICE:
Rice, White Rice, Sambar Rice, Lemon Rice, Tomato Rice, Tamarind Rice,
Coconut Rice, Curd Rice, Vegetable Biryani, Egg Biryani,
Chicken Biryani, Fried Rice, Jeera Rice

CURRIES:
Sambar, Rasam, Vegetable Kurma, Mixed Vegetables, Potato Curry,
Brinjal Curry, Drumstick Sambar, Kara Kuzhambu, Mor Kuzhambu,
Dal, Channa Masala, Rajma Curry

VEGETABLES:
Potato, Onion, Tomato, Carrot, Beans, Beetroot, Cabbage, Cauliflower,
Green Peas, Brinjal, Ladies Finger, Pumpkin, Bottle Gourd, Ridge Gourd,
Snake Gourd, Bitter Gourd, Drumstick, Raw Banana, Capsicum, Spinach,
Radish, Turnip, Mushroom, Sweet Corn

PORIYAL:
Beans Poriyal, Carrot Poriyal, Beetroot Poriyal, Cabbage Poriyal,
Potato Fry, Ladies Finger Fry, Raw Banana Fry

PROTEIN:
Boiled Egg, Omelette, Egg Curry, Egg, Chicken Curry, Chicken Fry,
Fish Fry, Fish Curry, Paneer, Paneer Butter Masala, Paneer Curry,
Soya Chunks Curry, Green Gram Sundal, Chickpea Sundal, Black Channa

SIDE DISHES:
Coconut Chutney, Tomato Chutney, Mint Chutney, Onion Chutney,
Peanut Chutney, Pickle, Papad, Curd, Buttermilk

FRUITS:
Banana, Apple, Orange, Sweet Lime, Papaya, Watermelon, Pineapple,
Guava, Grapes, Mango, Pomegranate, Sapota

DRINKS:
Milk, Tea, Coffee, Lemon Juice, Fresh Lime Soda

SNACKS:
Samosa, Bajji, Bonda, Pakoda, Murukku, Mixture, Sundal, Biscuit

DESSERTS:
Kesari, Payasam, Gulab Jamun, Laddu, Ice Cream, Sweet Pongal,
Rava Kesari

RULES:

1. Report every recognizable food item.
2. Maximum 10 food items.
3. Use EXACT canonical names.
4. Do NOT invent food names.
5. If two foods look similar, choose the closest canonical food.
6. Confidence must be between 0.70 and 0.99.
7. Estimate the visible portion realistically.
8. Give bounding boxes as percentages.
9. x and y represent the top-left corner.
10. w and h represent width and height.
11. Scan the complete image before answering.

Return ONLY valid JSON.

Example:

{
  "foods": [
    {
      "name": "Rice",
      "confidence": 0.93,
      "portionSize": "1 bowl (250g)",
      "boundingBox": {
        "x": 5,
        "y": 5,
        "w": 45,
        "h": 45
      }
    },
    {
      "name": "Sambar",
      "confidence": 0.89,
      "portionSize": "1 cup (150ml)",
      "boundingBox": {
        "x": 52,
        "y": 5,
        "w": 40,
        "h": 35
      }
    }
  ],
  "scene_description": "South Indian meal with rice and sambar"
}

If no recognizable food from the list is visible:

{
  "foods": [],
  "scene_description": "No recognizable Indian food found"
}
`;

// ── Main Edge Function ─────────────────────────────────────────────────────────

Deno.serve(async (req: Request) => {

  // CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: corsHeaders,
    });
  }

  try {

    // ── Read request ──────────────────────────────────────────────────────────

    const {
      imageBase64,
      mimeType = 'image/jpeg',
    } = await req.json();

    if (!imageBase64) {
      return new Response(
        JSON.stringify({
          error: 'imageBase64 is required',
        }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    // ── NVIDIA API key ────────────────────────────────────────────────────────

    const nvidiaKey = Deno.env.get('NVIDIA_API_KEY');

    if (!nvidiaKey) {
      return new Response(
        JSON.stringify({
          error: 'NVIDIA_API_KEY not configured',
        }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    // ── NVIDIA NIM request ────────────────────────────────────────────────────

    const nvidiaResponse = await fetch(
      NVIDIA_API_URL,
      {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${nvidiaKey}`,
        },

        body: JSON.stringify({

          // NVIDIA vision-capable model
          model: 'meta/llama-3.2-11b-vision-instruct',

          messages: [
            {
              role: 'user',

              content: [
                {
                  type: 'image_url',

                  image_url: {
                    url: `data:${mimeType};base64,${imageBase64}`,
                  },
                },

                {
                  type: 'text',
                  text: DETECTION_PROMPT,
                },
              ],
            },
          ],

          temperature: 0.1,
          top_p: 0.9,
          max_tokens: 1500,

        }),
      }
    );

    // ── NVIDIA error handling ─────────────────────────────────────────────────

    if (!nvidiaResponse.ok) {

      const errorText = await nvidiaResponse.text();

      console.error(
        'NVIDIA Vision API error:',
        nvidiaResponse.status,
        errorText
      );

      return new Response(
        JSON.stringify({
          error: `NVIDIA API error: ${nvidiaResponse.status}`,
          details: errorText,
        }),
        {
          status: 502,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    // ── Parse NVIDIA response ─────────────────────────────────────────────────

    const nvidiaData = await nvidiaResponse.json();

    const rawText =
      nvidiaData?.choices?.[0]?.message?.content ?? '';

    console.log(
      'NVIDIA raw response:',
      rawText
    );

    // ── Parse JSON ────────────────────────────────────────────────────────────

    let parsed: {
      foods?: unknown[];
      scene_description?: string;
    };

    try {

      parsed = JSON.parse(rawText);

    } catch {

      // Try extracting JSON from model response
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);

      if (!jsonMatch) {

        console.error(
          'No JSON in NVIDIA response:',
          rawText
        );

        return new Response(
          JSON.stringify({
            foods: [],
            scene_description:
              'Could not parse detection result',
          }),
          {
            status: 200,
            headers: {
              ...corsHeaders,
              'Content-Type': 'application/json',
            },
          }
        );
      }

      try {

        parsed = JSON.parse(
          jsonMatch[0]
        );

      } catch {

        return new Response(
          JSON.stringify({
            foods: [],
            scene_description:
              'Invalid JSON returned by NVIDIA model',
          }),
          {
            status: 200,
            headers: {
              ...corsHeaders,
              'Content-Type': 'application/json',
            },
          }
        );
      }
    }

    // ── Validate foods ─────────────────────────────────────────────────────────

    type RawFood = {
      name: string;

      confidence: number;

      portionSize: string;

      boundingBox: {
        x: number;
        y: number;
        w: number;
        h: number;
      };
    };

    const seen = new Set<string>();

    const validatedFoods = (parsed.foods ?? [])
      .map((item) => {

        const food =
          item as RawFood;

        const matched =
          resolveFood(
            food?.name ?? ''
          );

        if (!matched) {

          console.log(
            `Unresolved food: "${food?.name}" — skipping`
          );

          return null;
        }

        return {

          name: matched,

          confidence: Math.min(
            0.99,
            Math.max(
              0.60,
              Number(food?.confidence) || 0.80
            )
          ),

          portionSize:
            food?.portionSize ||
            'Standard serving',

          boundingBox: {

            x: Math.min(
              90,
              Math.max(
                0,
                Number(
                  food?.boundingBox?.x
                ) || 5
              )
            ),

            y: Math.min(
              90,
              Math.max(
                0,
                Number(
                  food?.boundingBox?.y
                ) || 5
              )
            ),

            w: Math.min(
              95,
              Math.max(
                5,
                Number(
                  food?.boundingBox?.w
                ) || 40
              )
            ),

            h: Math.min(
              95,
              Math.max(
                5,
                Number(
                  food?.boundingBox?.h
                ) || 35
              )
            ),
          },
        };
      })

      .filter(
        (
          food
        ): food is NonNullable<typeof food> => {

          if (!food) {
            return false;
          }

          if (seen.has(food.name)) {
            return false;
          }

          seen.add(food.name);

          return true;
        }
      );

    // ── Log detection ─────────────────────────────────────────────────────────

    console.log(
      `Detected ${validatedFoods.length} foods:`,
      validatedFoods
        .map(
          (food) => food.name
        )
        .join(', ')
    );

    // ── Return result ──────────────────────────────────────────────────────────

    return new Response(

      JSON.stringify({

        foods: validatedFoods,

        scene_description:
          parsed.scene_description ?? '',

      }),

      {
        status: 200,

        headers: {
          ...corsHeaders,
          'Content-Type':
            'application/json',
        },
      }
    );

  } catch (error) {

    console.error(
      'food-detect error:',
      error
    );

    return new Response(

      JSON.stringify({
        error:
          'Internal error during food detection',
      }),

      {
        status: 500,

        headers: {
          ...corsHeaders,
          'Content-Type':
            'application/json',
        },
      }
    );
  }
});