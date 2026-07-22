const CATEGORIES = [
  {
    id: 'health-monitoring',
    name: 'Health Monitoring Devices',
    nameBn: 'স্বাস্থ্য পর্যবেক্ষণ যন্ত্র',
    icon: '🩺',
    description: 'Monitor your health with precision devices',
    descriptionBn: 'সঠিক যন্ত্র দিয়ে আপনার স্বাস্থ্য পর্যবেক্ষণ করুন',
    showOnHome: true
  },
  {
    id: 'respiratory-care',
    name: 'Respiratory Care',
    nameBn: 'শ্বসনতন্ত্রের যত্ন',
    icon: '🫁',
    description: 'Breathe easy with quality respiratory products',
    descriptionBn: 'মানসম্পন্ন শ্বসন পণ্য দিয়ে সহজে শ্বাস নিন',
    showOnHome: true
  },
  {
    id: 'pain-relief',
    name: 'Pain Relief & Support',
    nameBn: 'ব্যথা নিরাময় ও সহায়তা',
    icon: '💆',
    description: 'Effective pain relief and body support',
    descriptionBn: 'কার্যকর ব্যথা নিরাময় ও শরীর সমর্থন',
    showOnHome: true
  },
  {
    id: 'personal-care',
    name: 'Personal Care & Wellness',
    nameBn: 'ব্যক্তিগত যত্ন ও সুস্থতা',
    icon: '🧴',
    description: 'Essential personal care products',
    descriptionBn: 'অপরিহার্য ব্যক্তিগত যত্নের পণ্য',
    showOnHome: true
  },
  {
    id: 'adult-wellness',
    name: 'Adult Wellness',
    nameBn: 'প্রাপ্তবয়স্ক সুস্থতা',
    icon: '🔐',
    description: 'Private and confidential wellness products',
    descriptionBn: 'ব্যক্তিগত ও গোপনীয় সুস্থতা পণ্য',
    showOnHome: false
  }
];

const PRODUCTS = [
  // Health Monitoring Devices
  {
    id: 'bp-monitor-01',
    name: 'ALPK-2 Automatic Digital Blood Pressure Monitor',
    nameBn: 'ALPK-2 অটোমেটিক ডিজিটাল ব্লাড প্রেশার মনিটর',
    category: 'health-monitoring',
    price: 1950,
    oldPrice: 2455,
    rating: 4.8,
    reviews: 234,
    stock: 'in-stock',
    badge: 'Best Seller',
    features: ['Irregular heartbeat detection', 'Large LCD display', 'Memory for 2 users', 'USB powered'],
    description: 'Professional-grade digital blood pressure monitor with dual user memory and irregular heartbeat detection. Easy to use with large backlit LCD display.',
    descriptionBn: 'দ্বৈত ব্যবহারকারী মনেমন্ত্রণ এবং অনিয়মিত হৃদস্পন্দন সনাক্তকরণের সাথে পেশাদার-গ্রেড ডিজিটাল ব্লাড প্রেশার মনিটর।',
    images: {
      main: 'assets/products/ALPK-2 Automatic Digital Blood Pressure Monitor.png',
      thumbnails: [
        'assets/products/ALPK-2 Automatic Digital Blood Pressure Monitor.png',
        'assets/products/ALPK-2 Automatic Digital Blood Pressure Monitor.png',
        'assets/products/ALPK-2 Automatic Digital Blood Pressure Monitor.png'
      ]
    },
    emoji: '🩺',
    warranty: '1 Year',
    specifications: [
      { label: 'Display Type', value: 'Large LCD Backlit' },
      { label: 'Measurement Range', value: '0-280 mmHg' },
      { label: 'Pulse Range', value: '40-180 bpm' },
      { label: 'Memory', value: '2 Users × 90 Readings Each' },
      { label: 'Cuff Size', value: 'Arm Circumference 22-32 cm' },
      { label: 'Power Supply', value: 'USB Type-C or 4× AAA Batteries' },
      { label: 'Accuracy', value: '±3 mmHg' },
      { label: 'Weight', value: '350g (without batteries)' }
    ],
    benefits: [
      'Detects irregular heartbeat for early cardiac awareness',
      'Dual-user memory lets couples track health together',
      'Large display makes readings easy for elderly users',
      'Clinically validated accuracy for reliable home monitoring'
    ],
    usage: [
      'Sit comfortably with your back supported and feet flat on the floor',
      'Wrap the cuff around your upper left arm, 2-3 cm above the elbow',
      'Ensure the cuff is snug but not tight — you should fit one finger underneath',
      'Press the Start button and remain still during measurement',
      'Read the results on the LCD display. Record readings for your doctor'
    ]
  },
  {
    id: 'pulse-ox-01',
    name: 'Fingertip Pulse Oximeter',
    nameBn: 'ফিঙ্গারটিপ পালস অক্সিমিটার',
    category: 'health-monitoring',
    price: 490,
    oldPrice: 650,
    rating: 4.7,
    reviews: 189,
    stock: 'in-stock',
    badge: 'Popular',
    features: ['SpO2 & Pulse Rate', 'OLED display', 'Auto shut-off', 'Lightweight'],
    description: 'Accurate fingertip pulse oximeter with OLED display. Measures blood oxygen saturation (SpO2) and pulse rate quickly and reliably.',
    descriptionBn: 'OLED ডিসপ্লে সহ নির্ভুল ফিঙ্গারটিপ পালস অক্সিমিটার।',
    images: {
      main: 'assets/products/Fingertip Pulse Oximeter.png',
      thumbnails: [
        'assets/products/Fingertip Pulse Oximeter.png',
        'assets/products/Fingertip Pulse Oximeter.png',
        'assets/products/Fingertip Pulse Oximeter.png'
      ]
    },
    emoji: '💓',
    warranty: '1 Year',
    specifications: [
      { label: 'SpO2 Range', value: '70-100%' },
      { label: 'Pulse Range', value: '25-250 bpm' },
      { label: 'Display', value: 'OLED Dual Color' },
      { label: 'Battery', value: '2× AAA (included)' },
      { label: 'Accuracy', value: '±2% SpO2' },
      { label: 'Weight', value: '50g' },
      { label: 'Auto Shut-off', value: '8 seconds idle' }
    ],
    benefits: [
      'Instant blood oxygen monitoring for respiratory health',
      'Helps detect early signs of breathing difficulties',
      'Compact size fits in your pocket for on-the-go monitoring',
      'Perfect for elderly, athletes, and high-altitude travelers'
    ],
    usage: [
      'Remove any nail polish from the finger to be tested',
      'Open the clip and insert your index or middle finger fully',
      'Press the clip closed gently and wait 10 seconds',
      'Read your SpO2 and pulse rate on the OLED display',
      'Normal SpO2 is 95-100%. Consult a doctor if consistently below 94%'
    ]
  },
  {
    id: 'thermo-01',
    name: 'Digital Thermometer',
    nameBn: 'ডিজিটাল থার্মোমিটার',
    category: 'health-monitoring',
    price: 250,
    oldPrice: 400,
    rating: 4.5,
    reviews: 312,
    stock: 'in-stock',
    badge: null,
    features: ['3-5 second reading', 'Fever alarm', 'Waterproof tip', 'Memory recall'],
    description: 'Fast and accurate digital thermometer with fever alarm and waterproof tip. Provides readings in just 3-5 seconds.',
    descriptionBn: 'জ্বর সতর্কতা এবং জলরোধী টিপ সহ দ্রুত ও নির্ভুল ডিজিটাল থার্মোমিটার।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '🌡️',
    warranty: '1 Year',
    specifications: [
      { label: 'Temperature Range', value: '32°C - 42°C' },
      { label: 'Accuracy', value: '±0.1°C' },
      { label: 'Reading Time', value: '3-5 Seconds' },
      { label: 'Battery', value: 'LR44 (included)' },
      { label: 'Waterproof', value: 'Yes (probe tip)' },
      { label: 'Memory', value: 'Last reading recall' }
    ],
    benefits: [
      'Ultra-fast readings in just 3-5 seconds — no waiting',
      'Fever alarm beeps when temperature exceeds 37.8°C',
      'Waterproof tip allows easy cleaning after each use',
      'Flexible tip ensures comfortable measurement for children'
    ],
    usage: [
      'Press the power button to turn on the thermometer',
      'Place the probe under the tongue, armpit, or rectum',
      'Hold still until you hear the beep indicating reading is complete',
      'Read the temperature on the digital display',
      'Clean the probe tip with alcohol before and after each use'
    ]
  },
  {
    id: 'ir-thermo-01',
    name: 'Infrared Forehead Thermometer',
    nameBn: 'ইনফ্রারেড কপাল থার্মোমিটার',
    category: 'health-monitoring',
    price: 750,
    oldPrice: 1100,
    rating: 4.6,
    reviews: 156,
    stock: 'in-stock',
    badge: 'New',
    features: ['Non-contact', 'Instant reading', 'Multi-color backlight', 'Memory'],
    description: 'Non-contact infrared thermometer for instant, hygienic temperature measurement. Color-coded backlight indicates fever levels.',
    descriptionBn: 'তাৎক্ষণিক, স্বাস্থ্যবিধিমত তাপমাত্রা পরিমাপের জন্য নন-কন্টাক্ট ইনফ্রারেড থার্মোমিটার।',
    images: {
      main: 'assets/products/Infrared Forehead Thermometer.png',
      thumbnails: [
        'assets/products/Infrared Forehead Thermometer.png',
        'assets/products/Infrared Forehead Thermometer.png',
        'assets/products/Infrared Forehead Thermometer.png'
      ]
    },
    emoji: '🔴',
    warranty: '1 Year',
    specifications: [
      { label: 'Measurement Distance', value: '1-5 cm' },
      { label: 'Reading Time', value: '1 Second' },
      { label: 'Backlight', value: 'Green/Yellow/Red' },
      { label: 'Memory', value: '32 Readings' },
      { label: 'Battery', value: '2× AAA' },
      { label: 'Auto Shut-off', value: '30 seconds' }
    ],
    benefits: [
      'Non-contact design prevents cross-contamination',
      'Color-coded backlight shows fever level at a glance',
      '1-second reading perfect for restless children and babies',
      '32-reading memory tracks temperature trends over time'
    ],
    usage: [
      'Remove the battery protection tab before first use',
      'Aim the sensor at the center of the forehead, 1-3 cm away',
      'Press the trigger button and hold steady for 1 second',
      'Read the temperature and note the backlight color',
      'Green = normal, Yellow = mild fever, Red = high fever'
    ]
  },
  {
    id: 'glucometer-01',
    name: 'Fast Blood Sugar Check Machine with 25pcs Strip',
    nameBn: 'দ্রুত ব্লাড শুগার চেক মেশিন ২৫পিস স্ট্রিপ সহ',
    category: 'health-monitoring',
    price: 1900,
    oldPrice: 2000,
    rating: 4.7,
    reviews: 178,
    stock: 'in-stock',
    badge: 'Best Seller',
    features: ['5 second results', 'No coding needed', 'Memory 500 readings', 'Small blood sample'],
    description: 'Fast blood sugar check machine with 25pcs test strips. 5-second results, no coding required, stores up to 500 readings with date/time.',
    descriptionBn: '২৫পিস টেস্ট স্ট্রিপ সহ দ্রুত ব্লাড শুগার চেক মেশিন।',
    images: {
      main: 'assets/products/Fast Blood Sugar Check Machine with 25pcs Strip.png',
      thumbnails: [
        'assets/products/Fast Blood Sugar Check Machine with 25pcs Strip.png',
        'assets/products/Fast Blood Sugar Check Machine with 25pcs Strip.png',
        'assets/products/Fast Blood Sugar Check Machine with 25pcs Strip.png'
      ]
    },
    emoji: '🩸',
    warranty: '1 Year',
    specifications: [
      { label: 'Test Time', value: '5 Seconds' },
      { label: 'Memory', value: '500 Readings with Date/Time' },
      { label: 'Sample Size', value: '0.6 μL' },
      { label: 'Range', value: '1.1 - 33.3 mmol/L' },
      { label: 'Coding', value: 'No coding required' },
      { label: 'Battery', value: 'CR2032 (included)' },
      { label: 'Test Strips', value: '25 pcs included' }
    ],
    benefits: [
      '5-second results mean less waiting and less discomfort',
      'Tiny 0.6 μL blood sample — barely felt during testing',
      'No coding needed — just insert strip and test immediately',
      '500-reading memory helps track sugar levels over weeks'
    ],
    usage: [
      'Wash and dry your hands thoroughly before testing',
      'Insert a test strip into the glucometer — it powers on automatically',
      'Use the lancet to prick the side of your fingertip',
      'Touch the blood drop to the edge of the test strip',
      'Read your blood sugar result in 5 seconds on the display'
    ]
  },
  {
    id: 'test-strips-01',
    name: 'Blood Glucose Test Strips (50 pcs)',
    nameBn: 'ব্লাড গ্লুকোজ টেস্ট স্ট্রিপ (৫০ পিস)',
    category: 'health-monitoring',
    price: 450,
    oldPrice: 600,
    rating: 4.4,
    reviews: 267,
    stock: 'in-stock',
    badge: null,
    features: ['50 strips per box', 'Compatible with major brands', 'Accurate results', 'Easy to use'],
    description: 'Precision blood glucose test strips. 50 strips per box. Compatible with most glucometer brands.',
    descriptionBn: 'সুনির্দিষ্ট ব্লাড গ্লুকোজ টেস্ট স্ট্রিপ। বাক্সে ৫০ স্ট্রিপ।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '📊',
    warranty: 'No Warranty',
    specifications: [
      { label: 'Quantity', value: '50 strips per box' },
      { label: 'Sample Size', value: '0.5-1.0 μL' },
      { label: 'Test Time', value: '5 Seconds' },
      { label: 'Shelf Life', value: '18 months unopened' },
      { label: 'Storage', value: '2-30°C, dry place' }
    ],
    benefits: [
      'Precision-engineered for consistent accurate readings',
      'Large pack of 50 strips for a full month of daily testing',
      'Compatible with most major glucometer brands',
      'Individually sealed for freshness and hygiene'
    ],
    usage: [
      'Check the expiry date on the box before use',
      'Store strips in a cool, dry place away from sunlight',
      'Insert one strip into your compatible glucometer',
      'Apply a small blood sample to the strip tip',
      'Dispose of used strips in a proper sharps container'
    ]
  },
  {
    id: 'scale-01',
    name: 'Digital Weighing Scale',
    nameBn: 'ডিজিটাল ওজন মাপার যন্ত্র',
    category: 'health-monitoring',
    price: 950,
    oldPrice: 1400,
    rating: 4.5,
    reviews: 143,
    stock: 'in-stock',
    badge: null,
    features: ['180kg capacity', 'Tempered glass', 'Step-on technology', 'Auto zero'],
    description: 'Sleek digital weighing scale with tempered glass platform. Measures up to 180kg with step-on technology.',
    descriptionBn: 'টেম্পার্ড গ্লাস প্ল্যাটফর্ম সহ চিকনা ডিজিটাল ওজন মাপার যন্ত্র।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '⚖️',
    warranty: '1 Year',
    specifications: [
      { label: 'Max Capacity', value: '180 kg' },
      { label: 'Accuracy', value: '±100g' },
      { label: 'Platform', value: 'Tempered Glass' },
      { label: 'Display', value: 'LCD Digital' },
      { label: 'Power', value: '2× CR2032 batteries' },
      { label: 'Size', value: '30 × 30 cm' }
    ],
    benefits: [
      'Step-on technology — just step on and get instant readings',
      'Tempered glass platform is durable and easy to clean',
      'Large LCD display shows weight clearly from standing position',
      'Sleek design looks great in any bathroom or bedroom'
    ],
    usage: [
      'Place the scale on a hard, flat surface (not carpet)',
      'Step on the scale with bare feet for accurate measurement',
      'Stand still until the reading stabilizes on the display',
      'Step off and the scale will auto-zero for next use',
      'Replace batteries when the display becomes dim'
    ]
  },

  // Respiratory Care
  {
    id: 'nebulizer-01',
    name: 'Portable Mesh Nebulizer',
    nameBn: 'পোর্টেবল মেশ নেবুলাইজার',
    category: 'respiratory-care',
    price: 499,
    oldPrice: 700,
    rating: 4.8,
    reviews: 198,
    stock: 'in-stock',
    badge: 'Best Seller',
    features: ['Silent operation', 'USB powered', 'Portable design', 'Self-cleaning'],
    description: 'Ultra-quiet portable mesh nebulizer for effective respiratory treatment at home or on the go.',
    descriptionBn: 'বাড়িতে বা যাতায়াতে কার্যকর শ্বসন চিকিৎসার জন্য অতি নীরব পোর্টেবল মেশ নেবুলাইজার।',
    images: {
      main: 'assets/products/Portable Mesh Nebulizer JSL-W303.png',
      thumbnails: [
        'assets/products/Portable Mesh Nebulizer JSL-W303.png',
        'assets/products/Portable Mesh Nebulizer JSL-W303.png',
        'assets/products/Portable Mesh Nebulizer JSL-W303.png'
      ]
    },
    emoji: '💨',
    warranty: '1 Year',
    specifications: [
      { label: 'Atomization Rate', value: '0.3 mL/min' },
      { label: 'Particle Size', value: '3-5 μm (MMAD)' },
      { label: 'Power Source', value: 'USB 5V / 2× AA Batteries' },
      { label: 'Noise Level', value: '< 40 dB' },
      { label: 'Medicine Cup', value: '8 mL capacity' },
      { label: 'Weight', value: '97g (without batteries)' }
    ],
    benefits: [
      'Ultra-quiet operation under 40dB — won\'t disturb sleeping children',
      'USB powered for use with power banks, laptops, or adapters',
      'Portable design lets you nebulize anywhere, anytime',
      'Self-cleaning mode keeps the mesh hygienic with minimal effort'
    ],
    usage: [
      'Twist open the medicine cup and add prescribed medication',
      'Close the cup securely and attach the mouthpiece or mask',
      'Press the power button to start nebulization',
      'Breathe slowly and deeply through the mouthpiece',
      'Treatment is complete when mist stops (typically 10-15 minutes)'
    ]
  },
  {
    id: 'vaporizer-01',
    name: 'Steam Vaporizer',
    nameBn: 'স্টিম ভেপোরাইজার',
    category: 'respiratory-care',
    price: 850,
    oldPrice: 1200,
    rating: 4.6,
    reviews: 134,
    stock: 'in-stock',
    badge: null,
    features: ['Auto shut-off', 'Medicine chamber', 'Night light', '1.2L capacity'],
    description: 'Reliable steam vaporizer with auto shut-off safety feature. Large 1.2L capacity for extended use.',
    descriptionBn: 'অটো শাট-অফ নিরাপত্তা বৈশিষ্ট্য সহ নির্ভরযোগ্য স্টিম ভেপোরাইজার।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '♨️',
    warranty: '6 Months',
    specifications: [
      { label: 'Tank Capacity', value: '1.2 Liters' },
      { label: 'Run Time', value: 'Up to 8 hours' },
      { label: 'Safety', value: 'Auto shut-off when empty' },
      { label: 'Medicine Chamber', value: 'Built-in' },
      { label: 'Night Light', value: 'Soft LED glow' },
      { label: 'Power', value: '220V AC' }
    ],
    benefits: [
      'Relieves congestion, cold symptoms, and dry sinuses',
      'Built-in medicine chamber for medicated steam therapy',
      'Auto shut-off prevents overheating when water runs low',
      'Soft night light doubles as a soothing bedroom lamp'
    ],
    usage: [
      'Fill the tank with clean tap water up to the max line',
      'Add prescribed inhalant to the medicine chamber if needed',
      'Place the vaporizer on a flat, stable surface away from edges',
      'Plug in and press the power button to start steaming',
      'Position your face 20-30 cm from the steam outlet and breathe normally'
    ]
  },
  {
    id: 'humidifier-01',
    name: 'Ultrasonic Humidifier',
    nameBn: 'আল্ট্রাসনিক হিউমিডিফায়ার',
    category: 'respiratory-care',
    price: 1100,
    oldPrice: 1600,
    rating: 4.5,
    reviews: 112,
    stock: 'in-stock',
    badge: 'New',
    features: ['Whisper quiet', 'LED night light', '3L tank', 'Auto shut-off'],
    description: 'Whisper-quiet ultrasonic humidifier with ambient LED light. 3-liter tank runs up to 12 hours.',
    descriptionBn: 'অ্যামবিয়েন্ট LED লাইট সহ ফিসফিস শান্ত আল্ট্রাসনিক হিউমিডিফায়ার।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '💧',
    warranty: '1 Year',
    specifications: [
      { label: 'Tank Capacity', value: '3 Liters' },
      { label: 'Run Time', value: 'Up to 12 hours' },
      { label: 'Mist Output', value: '250 mL/hour' },
      { label: 'Coverage Area', value: 'Up to 300 sq ft' },
      { label: 'Noise Level', value: '< 30 dB' },
      { label: 'LED Light', value: '7 color options' }
    ],
    benefits: [
      'Maintains optimal humidity to ease breathing and reduce snoring',
      'Whisper-quiet operation won\'t disturb your sleep',
      '3-liter tank runs all night without refilling',
      'Ambient LED light creates a calming bedroom atmosphere'
    ],
    usage: [
      'Lift the tank and fill it with clean, cool water',
      'Place the tank back on the base unit securely',
      'Select your desired mist level using the control dial',
      'Choose an LED color or turn the light off as preferred',
      'Clean the tank weekly with white vinegar to prevent buildup'
    ]
  },
  {
    id: 'heating-pad-01',
    name: 'Electric Heating Pad',
    nameBn: 'ইলেকট্রিক হিটিং প্যাড',
    category: 'respiratory-care',
    price: 650,
    oldPrice: 900,
    rating: 4.4,
    reviews: 98,
    stock: 'in-stock',
    badge: null,
    features: ['3 heat levels', 'Machine washable', 'Auto shut-off', 'Large size'],
    description: 'Soft electric heating pad with 3 temperature settings. Provides soothing warmth for muscle pain and cramps.',
    descriptionBn: '৩টি তাপমাত্রা সেটিং সহ নরম ইলেকট্রিক হিটিং প্যাড।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '🔥',
    warranty: '1 Year',
    specifications: [
      { label: 'Pad Size', value: '30 × 60 cm' },
      { label: 'Heat Levels', value: '3 (Low / Medium / High)' },
      { label: 'Temperature', value: '40°C - 60°C' },
      { label: 'Power', value: '100W' },
      { label: 'Material', value: 'Super-soft plush fabric' },
      { label: 'Washable', value: 'Yes (detach controller)' }
    ],
    benefits: [
      'Soothes muscle aches, back pain, and menstrual cramps',
      '3 heat levels let you customize comfort from gentle to deep warmth',
      'Large 30×60 cm pad covers shoulders, back, or abdomen',
      'Machine washable cover stays fresh with minimal effort'
    ],
    usage: [
      'Detach the controller before washing the pad',
      'Place the pad flat on the area you want to treat',
      'Plug in and select your preferred heat level',
      'Use for 15-20 minutes per session, up to 3 times daily',
      'Always use with the cloth cover — never apply directly to skin'
    ]
  },

  // Pain Relief & Support
  {
    id: 'lumbar-belt-01',
    name: 'Adjustable Lumbar Support Belt',
    nameBn: 'সামঞ্জস্যযোগ্য লাম্বার সাপোর্ট বেল্ট',
    category: 'pain-relief',
    price: 550,
    oldPrice: 800,
    rating: 4.6,
    reviews: 167,
    stock: 'in-stock',
    badge: 'Popular',
    features: ['Adjustable fit', 'Breathable mesh', 'Dual compression', 'Unisex'],
    description: 'Ergonomic lumbar support belt with adjustable compression. Breathable mesh design for all-day comfort.',
    descriptionBn: 'সামঞ্জস্যযোগ্য কম্প্রেশন সহ এরগোনোমিক লাম্বার সাপোর্ট বেল্ট।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '🦴',
    warranty: '6 Months',
    specifications: [
      { label: 'Material', value: 'Neoprene + Nylon Mesh' },
      { label: 'Adjustment', value: 'Dual Velcro straps' },
      { label: 'Size Range', value: '28-46 inch waist' },
      { label: 'Design', value: 'Ergonomic 4-ring support' },
      { label: 'Weight', value: '280g' },
      { label: 'Washable', value: 'Hand wash only' }
    ],
    benefits: [
      'Provides firm lower back support during daily activities',
      'Breathable mesh keeps you cool and comfortable all day',
      'Dual compression straps let you adjust support level',
      'Invisible under clothing for discreet daily wear'
    ],
    usage: [
      'Position the belt around your lower back with the support panel centered',
      'Pull the main straps forward and fasten the primary Velcro',
      'Adjust the secondary compression straps for a snug fit',
      'Wear during physical activities or prolonged sitting',
      'Remove after 2-3 hours to allow muscles to engage naturally'
    ]
  },
  {
    id: 'knee-support-01',
    name: 'Knee Support Brace',
    nameBn: 'হাঁটু সাপোর্ট ব্রেস',
    category: 'pain-relief',
    price: 450,
    oldPrice: 700,
    rating: 4.5,
    reviews: 145,
    stock: 'in-stock',
    badge: null,
    features: ['Flexible material', 'Anti-slip design', 'One size fits most', 'Washable'],
    description: 'Flexible knee support brace with anti-slip silicone band. Provides stable support during activity.',
    descriptionBn: 'অ্যান্টি-স্লিপ সিলিকন ব্যান্ড সহ নমনীয় হাঁটু সাপোর্ট ব্রেস।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '🦵',
    warranty: '3 Months',
    specifications: [
      { label: 'Material', value: 'Neoprene + Elastic Nylon' },
      { label: 'Anti-slip', value: 'Silicone gel strip' },
      { label: 'Size', value: 'One size (adjustable)' },
      { label: 'Design', value: 'Open patella wrap' },
      { label: 'Washable', value: 'Yes' }
    ],
    benefits: [
      'Stabilizes the knee joint during walking, running, or sports',
      'Anti-slip silicone band keeps the brace in place all day',
      'Open patella design reduces pressure on the kneecap',
      'Flexible material allows full range of motion'
    ],
    usage: [
      'Slide the brace over your foot and position it over your knee',
      'Center the open patella hole directly over your kneecap',
      'Pull the top and bottom straps to secure snugly',
      'Adjust tension for comfortable compression without pinching',
      'Wear during activity or as recommended by your physician'
    ]
  },
  {
    id: 'posture-01',
    name: 'Posture Corrector',
    nameBn: 'ভঙ্গি সংশোধক',
    category: 'pain-relief',
    price: 650,
    oldPrice: 950,
    rating: 4.4,
    reviews: 123,
    stock: 'in-stock',
    badge: null,
    features: ['Adjustable straps', 'Invisible under clothes', 'Comfortable padding', 'Unisex'],
    description: 'Discreet posture corrector that trains your muscles to maintain proper alignment. Invisible under clothing.',
    descriptionBn: 'আপনার পেশীকে সঠিক অ্যালাইনমেন্ট বজায় রাখতে প্রশিক্ষণ দেওয়া অদৃশ্য ভঙ্গি সংশোধক।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '🧍',
    warranty: '6 Months',
    specifications: [
      { label: 'Material', value: 'Breathable neoprene' },
      { label: 'Adjustment', value: 'Dual shoulder straps' },
      { label: 'Visibility', value: 'Invisible under clothing' },
      { label: 'Padding', value: 'Soft armpit cushions' },
      { label: 'Size', value: 'Adjustable (S-XL)' }
    ],
    benefits: [
      'Retrains muscles to maintain natural upright posture',
      'Discreet design is completely invisible under shirts',
      'Soft padding prevents chafing during extended wear',
      'Builds muscle memory for better posture even without the brace'
    ],
    usage: [
      'Put it on like a backpack with straps over each shoulder',
      'Adjust the straps until your shoulders are gently pulled back',
      'Start with 15-30 minutes daily and gradually increase',
      'Wear while working at a desk or during daily activities',
      'Combine with stretching exercises for best results'
    ]
  },
  {
    id: 'massager-01',
    name: 'Electric Neck & Shoulder Massager',
    nameBn: 'ইলেকট্রিক ঘাড় ও কাঁধ ম্যাসাজার',
    category: 'pain-relief',
    price: 245,
    oldPrice: 350,
    rating: 4.7,
    reviews: 189,
    stock: 'in-stock',
    badge: 'Best Seller',
    features: ['Heat therapy', '3 speed levels', 'Rechargeable', 'Ergonomic design'],
    description: 'Deep-kneading electric massager with heat therapy for neck, shoulders, and back. Rechargeable and portable.',
    descriptionBn: 'ঘাড়, কাঁধ এবং পিঠের জন্য হিট থেরাপি সহ গভীর-নিঁইটা ইলেকট্রিক ম্যাসাজার।',
    images: {
      main: 'assets/products/mini massage stick.png',
      thumbnails: [
        'assets/products/mini massage stick.png',
        'assets/products/mini massage stick.png',
        'assets/products/mini massage stick.png'
      ]
    },
    emoji: '💆',
    warranty: '1 Year',
    specifications: [
      { label: 'Massage Nodes', value: '8 rotating shiatsu nodes' },
      { label: 'Heat Function', value: 'Infrared 40°C' },
      { label: 'Speed Levels', value: '3 (Low / Medium / High)' },
      { label: 'Battery', value: 'Rechargeable 2000mAh' },
      { label: 'Run Time', value: 'Up to 2 hours' },
      { label: 'Auto Shut-off', value: '15 minutes' }
    ],
    benefits: [
      'Deep-kneading shiatsu nodes release tension knots effectively',
      'Infrared heat therapy increases blood circulation and relaxation',
      'Cordless and rechargeable for use anywhere',
      'Ergonomic handle lets you control pressure and position'
    ],
    usage: [
      'Place the massager around your neck or shoulders',
      'Press the power button to start the rotating nodes',
      'Use the speed button to cycle through 3 intensity levels',
      'Activate the heat function for enhanced muscle relaxation',
      'Auto shut-off activates after 15 minutes for safety'
    ]
  },
  {
    id: 'hot-water-bag-01',
    name: 'Premium Hot Water Bag',
    nameBn: 'প্রিমিয়াম হট ওয়াটার ব্যাগ',
    category: 'pain-relief',
    price: 350,
    oldPrice: 500,
    rating: 4.6,
    reviews: 203,
    stock: 'in-stock',
    badge: 'Popular',
    features: ['Leak-proof design', 'Soft fleece cover', 'Heat retention 3+ hours', 'Ergonomic shape'],
    description: 'Premium hot water bag with soft fleece cover for safe and comfortable heat therapy. Leak-proof design with extended heat retention.',
    descriptionBn: 'নিরাপদ ও আরামদায়ক হিট থেরাপির জন্য নরম ফ্লিস কভার সহ প্রিমিয়াম হট ওয়াটার ব্যাগ।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '🫗',
    warranty: '3 Months',
    specifications: [
      { label: 'Material', value: 'Premium Natural Rubber' },
      { label: 'Cover', value: 'Soft Fleece (removable)' },
      { label: 'Capacity', value: '2 Liters' },
      { label: 'Heat Retention', value: '3+ Hours' },
      { label: 'Color', value: 'Red' },
      { label: 'Weight', value: '350g (empty)' }
    ],
    benefits: [
      'Provides instant relief from muscle pain and cramps',
      'Helps reduce stiffness in joints and back',
      'Safe leak-proof design prevents scalding',
      'Soft fleece cover provides gentle, comfortable warmth'
    ],
    usage: [
      'Boil water and let it cool for 1-2 minutes',
      'Open the stopper carefully and fill the bag two-thirds full',
      'Squeeze out excess air and close the stopper tightly',
      'Wrap with the fleece cover before applying to affected area',
      'Apply for 15-20 minutes. Allow skin to rest before reapplying'
    ]
  },
  {
    id: 'massage-stick-01',
    name: 'Mini Massage Stick',
    nameBn: 'মিনি মাসাজ স্টিক',
    category: 'pain-relief',
    price: 245,
    oldPrice: 350,
    rating: 4.5,
    reviews: 87,
    stock: 'in-stock',
    badge: 'New',
    features: ['Compact portable design', 'Deep tissue relief', 'Ergonomic grip', 'Lightweight'],
    description: 'Compact mini massage stick for instant deep tissue relief on the go. Ergonomic grip and lightweight design make it perfect for neck, shoulders, and back.',
    descriptionBn: 'যেকোনো সময় গভীর টিশু মাসাজের জন্য কমপ্যাক্ট মিনি মাসাজ স্টিক।',
    images: {
      main: 'assets/products/mini massage stick.png',
      thumbnails: [
        'assets/products/mini massage stick.png',
        'assets/products/mini massage stick.png',
        'assets/products/mini massage stick.png'
      ]
    },
    emoji: '💆',
    warranty: '3 Months',
    specifications: [
      { label: 'Type', value: 'Manual Massage Stick' },
      { label: 'Material', value: 'ABS + Silicone Nodes' },
      { label: 'Length', value: '18 cm' },
      { label: 'Weight', value: '120g' },
      { label: 'Grip', value: 'Ergonomic non-slip handle' },
      { label: 'Massage Points', value: '4 rotating nodes' }
    ],
    benefits: [
      'Instant muscle relief wherever you are — office, home, or travel',
      'Deep tissue kneading targets knots and tension points',
      'Compact size fits in your bag for on-the-go pain relief',
      'Lightweight ergonomic design prevents hand fatigue during use'
    ],
    usage: [
      'Identify the muscle area that needs relief (neck, shoulder, back, or legs)',
      'Place the massage stick nodes against the affected area',
      'Apply gentle pressure and roll back and forth for 30-60 seconds',
      'Move to adjacent tight spots and repeat the rolling motion',
      'Use for 5-10 minutes per session, 2-3 times daily as needed'
    ]
  },

  // Personal Care & Wellness
  {
    id: 'pregnancy-test-01',
    name: 'Early Result Pregnancy Test Kit',
    nameBn: 'আগাম ফলাফল গর্ভাবস্থা পরীক্ষার কিট',
    category: 'personal-care',
    price: 120,
    oldPrice: 200,
    rating: 4.6,
    reviews: 234,
    stock: 'in-stock',
    badge: null,
    features: ['99% accurate', 'Early detection', 'Easy to use', 'Fast results'],
    description: 'High-accuracy pregnancy test kit providing results in 3 minutes. Can detect pregnancy up to 6 days before missed period.',
    descriptionBn: '৩ মিনিটে ফলাফল প্রদানকারী উচ্চ-নির্ভুলতা গর্ভাবস্থা পরীক্ষার কিট।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '🤰',
    warranty: 'No Warranty',
    specifications: [
      { label: 'Accuracy', value: '99%+' },
      { label: 'Result Time', value: '3 Minutes' },
      { label: 'Early Detection', value: 'Up to 6 days before missed period' },
      { label: 'HCG Sensitivity', value: '25 mIU/mL' },
      { label: 'Contents', value: '1 test strip + 1 dropper' }
    ],
    benefits: [
      '99%+ accuracy gives you reliable results with confidence',
      'Early detection up to 6 days before your missed period',
      'Simple dip-and-wait process — no complicated steps',
      'Clear positive/negative results eliminate guesswork'
    ],
    usage: [
      'Collect a urine sample in a clean, dry container',
      'Dip the test strip into the urine for 10 seconds up to the MAX line',
      'Place the strip on a flat surface and wait 3 minutes',
      'Read the result: two lines = pregnant, one line = not pregnant',
      'Test with first-morning urine for the most accurate result'
    ]
  },
  {
    id: 'first-aid-01',
    name: 'First Aid Box First Aid Kit IRISH Big Size',
    nameBn: 'ফার্স্ট এইড বক্স ফার্স্ট এইড কিট আইরিশ বিগ সাইজ',
    category: 'personal-care',
    price: 2100,
    oldPrice: 2300,
    rating: 4.7,
    reviews: 198,
    stock: 'in-stock',
    badge: 'Popular',
    features: ['60+ items', 'Compact case', 'Emergency guide', 'Travel friendly'],
    description: 'Comprehensive first aid kit with 60+ essential items. Compact hard-shell case with organized compartments.',
    descriptionBn: '৬০+ অপরিহার্য পণ্য সহ বিস্তৃত ফার্স্ট এইড কিট।',
    images: {
      main: 'assets/products/First Aid Box First Aid Kit IRISH Big Size.png',
      thumbnails: [
        'assets/products/First Aid Box First Aid Kit IRISH Big Size.png',
        'assets/products/First Aid Box First Aid Kit IRISH Big Size.png',
        'assets/products/First Aid Box First Aid Kit IRISH Big Size.png'
      ]
    },
    emoji: '🏥',
    warranty: 'No Warranty',
    specifications: [
      { label: 'Items', value: '60+ pieces' },
      { label: 'Case', value: 'Hard-shell EVA case' },
      { label: 'Contents', value: 'Bandages, antiseptic, scissors, tweezers, gauze, tape' },
      { label: 'Guide', value: 'CPR & first aid instruction card' },
      { label: 'Size', value: '22 × 16 × 8 cm' },
      { label: 'Weight', value: '450g' }
    ],
    benefits: [
      'Comprehensive kit covers cuts, burns, sprains, and emergencies',
      'Compact hard-shell case protects contents during travel',
      'Organized compartments find what you need instantly',
      'Emergency guide helps even non-medical people respond to crises'
    ],
    usage: [
      'Familiarize yourself with all contents when you first receive the kit',
      'Store in an easily accessible location at home or in your car',
      'For minor wounds: clean with antiseptic wipe, apply bandage',
      'Check expiration dates on medications every 6 months',
      'Replenish used items immediately to keep the kit complete'
    ]
  },
  {
    id: 'medicine-org-01',
    name: 'Weekly Medicine Organizer',
    nameBn: 'সাপ্তাহিক ওষুধ সংগঠক',
    category: 'personal-care',
    price: 250,
    oldPrice: 400,
    rating: 4.3,
    reviews: 156,
    stock: 'in-stock',
    badge: null,
    features: ['7-day compartments', 'BPA free', 'Pill reminder', 'Travel size'],
    description: 'BPA-free weekly pill organizer with 7 daily compartments. Keeps your medication schedule on track.',
    descriptionBn: 'BPA-মুক্ত সাপ্তাহিক পিল অর্গানাইজার ৭টি দৈনিক কম্পার্টমেন্ট সহ।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '💊',
    warranty: 'No Warranty',
    specifications: [
      { label: 'Material', value: 'BPA-free food-grade plastic' },
      { label: 'Compartments', value: '7 (Mon-Sun)' },
      { label: 'Labels', value: 'Day-of-week in English & Bangla' },
      { label: 'Size', value: '20 × 4 × 3 cm' },
      { label: 'Color', value: 'Rainbow (each day different)' }
    ],
    benefits: [
      'Never miss a dose with clearly labeled daily compartments',
      'BPA-free material is safe for storing medications',
      'Compact size fits in your bag for travel convenience',
      'Color-coded days make it easy to track your weekly schedule'
    ],
    usage: [
      'Open each compartment and fill with your prescribed medications',
      'Arrange by day of the week for easy daily reference',
      'Keep the organizer in a visible place as a daily reminder',
      'Refill at the beginning of each week or when compartments are empty',
      'Carry with you when traveling to maintain your medication routine'
    ]
  },
  {
    id: 'sanitizer-01',
    name: 'Premium Hand Sanitizer (500ml)',
    nameBn: 'প্রিমিয়াম হ্যান্ড স্যানিটাইজার (৫০০ মিলি)',
    category: 'personal-care',
    price: 180,
    oldPrice: 280,
    rating: 4.5,
    reviews: 345,
    stock: 'in-stock',
    badge: null,
    features: ['70% alcohol', 'Moisturizing', 'Kills 99.9% germs', 'Pleasant scent'],
    description: 'Premium hand sanitizer with 70% alcohol and moisturizing agents. Kills 99.9% of germs without drying skin.',
    descriptionBn: '৭০% অ্যালকোহল এবং ময়েশ্চারাইজিং এজেন্ট সহ প্রিমিয়াম হ্যান্ড স্যানিটাইজার।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '🧴',
    warranty: 'No Warranty',
    specifications: [
      { label: 'Alcohol Content', value: '70% v/v' },
      { label: 'Volume', value: '500 mL' },
      { label: 'Germ Kill Rate', value: '99.9%' },
      { label: 'Added Benefits', value: 'Aloe Vera + Vitamin E' },
      { label: 'Scent', value: 'Light fresh fragrance' }
    ],
    benefits: [
      'Kills 99.9% of germs without soap and water',
      '70% alcohol exceeds WHO recommended concentration',
      'Aloe Vera and Vitamin E prevent skin from drying out',
      'Pump bottle design for hygienic, mess-free dispensing'
    ],
    usage: [
      'Pump a coin-sized amount onto your palm',
      'Rub hands together covering all surfaces — palms, back, between fingers',
      'Continue rubbing for 20-30 seconds until completely dry',
      'Use before eating, after touching surfaces, or when soap isn\'t available',
      'Do not rinse off — let the sanitizer air dry for full effectiveness'
    ]
  },

  // Adult Wellness
  {
    id: 'condom-01',
    name: 'Premium Protection Condoms (Pack of 10)',
    nameBn: 'প্রিমিয়াম প্রোটেকশন কন্ডম (১০ প্যাক)',
    category: 'adult-wellness',
    price: 350,
    oldPrice: 500,
    rating: 4.5,
    reviews: 89,
    stock: 'in-stock',
    badge: null,
    features: ['Ultra thin', 'Extra lubricated', 'Dotted & textured', 'Dermatologically tested'],
    description: 'Premium quality ultra-thin condoms with extra lubrication. Dermatologically tested for safety.',
    descriptionBn: 'অতিরিক্ত লুব্রিকেশন সহ প্রিমিয়াম মানের আলতা পাতলা কন্ডম।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '🔒',
    warranty: 'No Warranty',
    specifications: [
      { label: 'Quantity', value: '10 pieces per pack' },
      { label: 'Type', value: 'Dotted & Textured' },
      { label: 'Thickness', value: 'Ultra-thin 0.045mm' },
      { label: 'Lubrication', value: 'Extra silicone lubricant' },
      { label: 'Material', value: 'Natural latex' },
      { label: 'Tested', value: 'Dermatologically tested' }
    ],
    benefits: [
      'Ultra-thin design for enhanced sensitivity and natural feel',
      'Extra lubrication ensures comfortable, friction-free experience',
      'Dotted texture provides additional stimulation for both partners',
      'Dermatologically tested for safety and reliability'
    ],
    usage: [
      'Check the expiry date on the packaging before use',
      'Tear open the wrapper carefully along the serrated edge',
      'Pinch the tip and roll the condom down the full length',
      'After use, hold the base and remove carefully',
      'Dispose in a waste bin — never flush condoms'
    ]
  },
  {
    id: 'condom-02',
    name: 'Sensitive Comfort Condoms (Pack of 6)',
    nameBn: 'সেন্সিটিভ কমফোর্ট কন্ডম (৬ প্যাক)',
    category: 'adult-wellness',
    price: 220,
    oldPrice: 350,
    rating: 4.4,
    reviews: 67,
    stock: 'in-stock',
    badge: null,
    features: ['Natural feel', 'Regular fit', 'Silicone lubricated', 'Easy on'],
    description: 'Sensitive comfort condoms designed for natural feel. Regular fit with premium silicone lubrication.',
    descriptionBn: 'প্রাকৃতিক অনুভূতির জন্য ডিজাইন করা সেন্সিটিভ কমফোর্ট কন্ডম।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '🛡️',
    warranty: 'No Warranty',
    specifications: [
      { label: 'Quantity', value: '6 pieces per pack' },
      { label: 'Fit', value: 'Regular fit' },
      { label: 'Thickness', value: 'Standard 0.065mm' },
      { label: 'Lubrication', value: 'Silicone-based' },
      { label: 'Material', value: 'Natural latex' }
    ],
    benefits: [
      'Regular fit provides a comfortable, natural wearing experience',
      'Premium silicone lubrication lasts longer without drying',
      'Thin enough for sensitivity, thick enough for confidence',
      'Affordable pack for regular use couples'
    ],
    usage: [
      'Check the expiry date before use',
      'Open the wrapper carefully from the serrated edge',
      'Pinch the reservoir tip and roll down fully',
      'After use, remove while still firm by holding the base',
      'Dispose responsibly in a waste bin'
    ]
  },
  {
    id: 'lubricant-01',
    name: 'Personal Lubricant Water-Based (100ml)',
    nameBn: 'ব্যক্তিগত লুব্রিকেন্ট ওয়াটার-বেসড (১০০ মিলি)',
    category: 'adult-wellness',
    price: 450,
    oldPrice: 650,
    rating: 4.6,
    reviews: 78,
    stock: 'in-stock',
    badge: null,
    features: ['Water-based', 'Non-staining', 'Compatible with condoms', 'pH balanced'],
    description: 'Premium water-based personal lubricant. Non-staining, condom compatible, and pH balanced for comfort.',
    descriptionBn: 'প্রিমিয়াম ওয়াটার-বেসড ব্যক্তিগত লুব্রিকেন্ট।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '💧',
    warranty: 'No Warranty',
    specifications: [
      { label: 'Volume', value: '100 mL' },
      { label: 'Base', value: 'Water-based' },
      { label: 'pH Level', value: '4.5-5.5 (skin balanced)' },
      { label: 'Condom Safe', value: 'Yes — latex compatible' },
      { label: 'Staining', value: 'Non-staining' },
      { label: 'Fragrance', value: 'Unscented' }
    ],
    benefits: [
      'Water-based formula feels natural and comfortable',
      'Non-staining — won\'t ruin sheets or clothing',
      'Safe with latex condoms and silicone toys',
      'pH-balanced to match body\'s natural chemistry'
    ],
    usage: [
      'Apply desired amount to the area or directly to a condom',
      'Reapply as needed during use — water-based can absorb over time',
      'Washes off easily with warm water — no special cleaner needed',
      'Store at room temperature away from direct sunlight',
      'Use within 12 months of opening for best quality'
    ]
  },
  {
    id: 'lubricant-02',
    name: 'Silk Touch Lubricant (50ml)',
    nameBn: 'সিল্ক টাচ লুব্রিকেন্ট (৫০ মিলি)',
    category: 'adult-wellness',
    price: 350,
    oldPrice: 500,
    rating: 4.5,
    reviews: 56,
    stock: 'in-stock',
    badge: 'New',
    features: ['Silky smooth', 'Long lasting', 'Fragrance free', 'Travel size'],
    description: 'Silky smooth personal lubricant with long-lasting formula. Fragrance-free and travel-friendly.',
    descriptionBn: 'দীর্ঘস্থায়ী ফর্মুলা সহ সিল্কি মসৃণ ব্যক্তিগত লুব্রিকেন্ট।',
    images: { main: null, thumbnails: [null, null, null] },
    emoji: '✨',
    warranty: 'No Warranty',
    specifications: [
      { label: 'Volume', value: '50 mL' },
      { label: 'Formula', value: 'Silky smooth hybrid' },
      { label: 'Longevity', value: 'Long-lasting' },
      { label: 'Fragrance', value: 'Fragrance-free' },
      { label: 'Size', value: 'Travel-friendly pocket size' }
    ],
    benefits: [
      'Silky smooth texture provides luxurious, natural feel',
      'Long-lasting formula means fewer interruptions to reapply',
      'Fragrance-free for sensitive skin compatibility',
      'Compact 50mL bottle fits discreetly in any bag or pocket'
    ],
    usage: [
      'Apply a small amount to desired area',
      'Reapply as desired — formula stays smooth longer',
      'Compatible with latex condoms',
      'Rinses off easily with water',
      'Keep in a cool, dry place away from direct sunlight'
    ]
  }
];

const COUPONS = [
  {
    code: 'WELCOME10',
    type: 'percentage',
    value: 10,
    minOrder: 0,
    description: '10% OFF on First Order',
    descriptionBn: 'প্রথম অর্ডারে ১০% ছাড়',
    isFirstOrder: true
  },
  {
    code: 'CARE500',
    type: 'fixed',
    value: 500,
    minOrder: 3000,
    description: '500 Taka OFF on orders above ৳3000',
    descriptionBn: '৳৩০০০+ অর্ডারে ৫০০ টাকা ছাড়',
    isFirstOrder: false
  },
  {
    code: 'HEALTH100',
    type: 'fixed',
    value: 100,
    minOrder: 1000,
    description: '100 Taka OFF on orders above ৳1000',
    descriptionBn: '৳১০০০+ অর্ডারে ১০০ টাকা ছাড়',
    isFirstOrder: false
  },
  {
    code: 'BUNDLE5',
    type: 'percentage',
    value: 5,
    minOrder: 0,
    description: 'Extra 5% OFF on 2+ products',
    descriptionBn: '২+ পণ্যে অতিরিক্ত ৫% ছাড়',
    minItems: 2,
    isFirstOrder: false
  }
];

const REVIEWS = [
  {
    name: 'রাহাত হোসেন',
    nameEn: 'Rahat Hosen',
    avatar: 'R',
    rating: 5,
    date: '2026-07-15',
    text: 'Excellent BP monitor! Very accurate readings and easy to use. The dual memory feature is great for my parents.',
    textBn: 'দারুণ বিপি মনিটর! খুবই নির্ভুল রিডিং এবং ব্যবহারে সহজ।'
  },
  {
    name: 'নাফিসা আক্তার',
    nameEn: 'Nafisa Akter',
    avatar: 'N',
    rating: 5,
    date: '2026-07-10',
    text: 'Fast delivery and genuine product. The pulse oximeter works perfectly. Highly recommended for families!',
    textBn: 'দ্রুত ডেলিভারি এবং আসল পণ্য। পালস অক্সিমিটার নিখুঁতভাবে কাজ করে।'
  },
  {
    name: 'কামরুজ্জামান',
    nameEn: 'Kamruzzaman',
    avatar: 'K',
    rating: 4,
    date: '2026-07-05',
    text: 'Good nebulizer at a reasonable price. My whole family uses it during cold season. Very quiet operation.',
    textBn: 'যুক্তিমূলক মূল্যে ভালো নেবুলাইজার। আমার পুরো পরিবার ঠান্ডা মৌসুমে ব্যবহার করে।'
  },
  {
    name: 'সাবরিনা ইসলাম',
    nameEn: 'Sabrina Islam',
    avatar: 'S',
    rating: 5,
    date: '2026-06-28',
    text: 'Amazing first aid box! Everything you need is included. Great quality and well-organized.',
    textBn: 'অসাধারণ ফার্স্ট এইড বক্স! আপনার প্রয়োজনীয় সবকিছু অন্তর্ভুক্ত।'
  },
  {
    name: 'তানভীর আহমেদ',
    nameEn: 'Tanveer Ahmed',
    avatar: 'T',
    rating: 5,
    date: '2026-06-20',
    text: 'Best online healthcare store in Bangladesh. Products are genuine and prices are fair. Fast COD delivery!',
    textBn: 'বাংলাদেশের সেরা অনলাইন হেলথকেয়ার স্টোর। পণ্য আসল এবং মূল্য যৌক্তিক।'
  },
  {
    name: 'মাহমুদা পারভিন',
    nameEn: 'Mahmuda Parvin',
    avatar: 'M',
    rating: 4,
    date: '2026-06-15',
    text: 'The digital weighing scale is very accurate. I love the sleek design. Delivery was fast too.',
    textBn: 'ডিজিটাল ওজন মাপার যন্ত্র খুবই নির্ভুল। আমি চিকনা ডিজাইন পছন্দ করি।'
  }
];

const FAQS = [
  {
    question: 'How long does delivery take?',
    questionBn: 'ডেলিভারি কতক্ষণ সময় নেয়?',
    answer: 'Standard delivery within Dhaka takes 1-2 days. Outside Dhaka, delivery takes 3-5 business days.',
    answerBn: 'ঢাকার মধ্যে স্ট্যান্ডার্ড ডেলিভারি ১-২ দিন সময় নেয়। ঢাকার বাইরে ৩-৫ কার্যদিবস সময় নেয়।'
  },
  {
    question: 'Are all products genuine?',
    questionBn: 'সব পণ্য কি আসল?',
    answer: 'Yes, all our products are 100% genuine and come with manufacturer warranty where applicable.',
    answerBn: 'হ্যাঁ, আমাদের সব পণ্য ১০০% আসল এবং প্রযোজ্য ক্ষেত্রে প্রস্তুতকারকের ওয়ারেন্টি সহ আসে।'
  },
  {
    question: 'What payment methods are available?',
    questionBn: 'কি কি পেমেন্ট পদ্ধতি পাওয়া যায়?',
    answer: 'We accept Cash on Delivery, bKash, Nagad, Rocket, and all major cards via SSLCommerz.',
    answerBn: 'আমরা ক্যাশ অন ডেলিভারি, বিকাশ, নগদ, রকেট এবং SSLCommerz এর মাধ্যমে সব প্রধান কার্ড গ্রহণ করি।'
  },
  {
    question: 'How do I track my order?',
    questionBn: 'আমি কিভাবে আমার অর্ডার ট্র্যাক করব?',
    answer: 'After placing an order, you will receive an order ID. Use our Order Tracking page to check your delivery status in real-time.',
    answerBn: 'অর্ডার দেওয়ার পর আপনি একটি অর্ডার আইডি পাবেন। আমাদের অর্ডার ট্র্যাকিং পৃষ্ঠায় আপনার ডেলিভারি স্ট্যাটাস চেক করুন।'
  },
  {
    question: 'What is your return policy?',
    questionBn: 'আপনার রিটার্ন নীতি কি?',
    answer: 'We offer a 7-day return policy for unused products in original packaging. Contact our support team to initiate a return.',
    answerBn: 'আমরা মূল প্যাকেজিংয়ে অব্যবহৃত পণ্যের জন্য ৭ দিনের রিটার্ন নীতি প্রদান করি।'
  },
  {
    question: 'Do you offer warranty?',
    questionBn: 'আপনারা কি ওয়ারেন্টি দেন?',
    answer: 'Most electronic devices come with a 1-year manufacturer warranty. Check individual product pages for warranty details.',
    answerBn: 'বেশিরভাগ ইলেকট্রনিক ডিভাইস ১ বছরের প্রস্তুতকারকের ওয়ারেন্টি সহ আসে।'
  }
];
