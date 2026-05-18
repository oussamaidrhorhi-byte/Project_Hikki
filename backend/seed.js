import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Tour from './models/Tour.js'
import Review from './models/Review.js'
import Booking from './models/Booking.js'
import User from './models/User.js'

dotenv.config()

// ─── HELPERS ────────────────────────────────────────────────
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
const randDate = (start, end) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))

// ─── TOURS DATA ─────────────────────────────────────────────
const toursData = [
   { title: "Bali Paradise Escape", city: "Bali", address: "Kuta, Bali, Indonesia", distance: 500, photo: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800", desc: "Experience the magic of Bali with stunning temples, lush rice terraces and pristine beaches. A perfect tropical getaway for couples and families.", price: 299, maxGroupSize: 15, featured: true },
   { title: "Paris City of Light", city: "Paris", address: "Champs-Élysées, Paris, France", distance: 200, photo: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800", desc: "Discover the romance of Paris — the Eiffel Tower, world-class museums and exquisite French cuisine await you.", price: 499, maxGroupSize: 10, featured: true },
   { title: "Safari Adventure Kenya", city: "Nairobi", address: "Masai Mara, Kenya", distance: 1200, photo: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800", desc: "Witness the great migration and get up close with Africa's Big Five on an unforgettable Kenyan safari.", price: 799, maxGroupSize: 8, featured: true },
   { title: "Tokyo Culture & Cuisine", city: "Tokyo", address: "Shinjuku, Tokyo, Japan", distance: 300, photo: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800", desc: "Immerse yourself in Tokyo's vibrant mix of ultra-modern technology and ancient traditions.", price: 599, maxGroupSize: 12, featured: false },
   { title: "Santorini Sunset Tour", city: "Santorini", address: "Oia, Santorini, Greece", distance: 150, photo: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800", desc: "Watch the famous Santorini sunset from the white-washed cliffs of Oia. A breathtaking Mediterranean experience.", price: 449, maxGroupSize: 10, featured: true },
   { title: "New York City Explorer", city: "New York", address: "Manhattan, New York, USA", distance: 100, photo: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800", desc: "See the iconic landmarks of New York — Times Square, Central Park and the Statue of Liberty.", price: 349, maxGroupSize: 20, featured: false },
   { title: "Machu Picchu Trek", city: "Cusco", address: "Machu Picchu, Peru", distance: 2000, photo: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800", desc: "Trek through the Andes and discover the ancient Incan citadel of Machu Picchu. A journey of a lifetime.", price: 649, maxGroupSize: 10, featured: true },
   { title: "Dubai Luxury Experience", city: "Dubai", address: "Downtown Dubai, UAE", distance: 80, photo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800", desc: "Experience ultimate luxury in Dubai — from desert safaris to the world's tallest building.", price: 899, maxGroupSize: 15, featured: false },
   { title: "Rome Ancient Wonders", city: "Rome", address: "Colosseum, Rome, Italy", distance: 250, photo: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800", desc: "Walk through 2000 years of history in Rome — the Colosseum, Vatican and Trevi Fountain await.", price: 399, maxGroupSize: 18, featured: false },
   { title: "Maldives Island Retreat", city: "Malé", address: "North Malé Atoll, Maldives", distance: 700, photo: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800", desc: "Crystal-clear waters, overwater bungalows and breathtaking coral reefs in the heart of the Indian Ocean.", price: 1299, maxGroupSize: 6, featured: true },
   { title: "Barcelona Architecture Tour", city: "Barcelona", address: "Las Ramblas, Barcelona, Spain", distance: 180, photo: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800", desc: "Explore Gaudí's masterpieces and the vibrant culture of one of Europe's most exciting cities.", price: 379, maxGroupSize: 14, featured: false },
   { title: "Cape Town Adventure", city: "Cape Town", address: "Table Mountain, Cape Town, South Africa", distance: 900, photo: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800", desc: "From Table Mountain to the Cape of Good Hope — Cape Town offers adventure, wine and stunning scenery.", price: 529, maxGroupSize: 12, featured: false },
   { title: "Istanbul Between Two Continents", city: "Istanbul", address: "Grand Bazaar, Istanbul, Turkey", distance: 400, photo: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800", desc: "Straddle two continents in magical Istanbul — Ottoman palaces, spice markets and the Bosphorus await.", price: 329, maxGroupSize: 16, featured: false },
   { title: "Patagonia End of the World", city: "Punta Arenas", address: "Torres del Paine, Chile", distance: 3000, photo: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800", desc: "Journey to the dramatic landscapes of Patagonia — glaciers, granite towers and pristine wilderness.", price: 999, maxGroupSize: 8, featured: true },
   { title: "Morocco Desert Journey", city: "Marrakech", address: "Sahara Desert, Morocco", distance: 800, photo: "https://images.unsplash.com/photo-1489493887464-892be6d1daae?w=800", desc: "Ride camels across golden dunes, sleep under the stars in the Sahara and explore ancient medinas.", price: 459, maxGroupSize: 12, featured: false },
   { title: "Iceland Northern Lights", city: "Reykjavik", address: "Thingvellir, Iceland", distance: 600, photo: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800", desc: "Chase the aurora borealis across Iceland's dramatic volcanic landscape. Geysers, waterfalls and lava fields.", price: 749, maxGroupSize: 10, featured: true },
   { title: "Vietnam River & Culture", city: "Hanoi", address: "Ha Long Bay, Vietnam", distance: 1100, photo: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800", desc: "Cruise through the limestone karsts of Ha Long Bay and discover the rich culture of northern Vietnam.", price: 389, maxGroupSize: 14, featured: false },
   { title: "Swiss Alps Winter Tour", city: "Interlaken", address: "Jungfrau Region, Switzerland", distance: 350, photo: "https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=800", desc: "Ski the pristine slopes of the Swiss Alps and enjoy cozy mountain lodges with panoramic views.", price: 849, maxGroupSize: 10, featured: false },
   { title: "Amazon Jungle Expedition", city: "Manaus", address: "Amazon Rainforest, Brazil", distance: 2500, photo: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800", desc: "Venture deep into the Amazon rainforest and discover the most biodiverse ecosystem on Earth.", price: 699, maxGroupSize: 8, featured: false },
   { title: "Egypt Pyramids & Nile", city: "Cairo", address: "Giza Plateau, Egypt", distance: 1000, photo: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=800", desc: "Stand in awe before the ancient pyramids and cruise the legendary Nile River through pharaonic history.", price: 479, maxGroupSize: 16, featured: true },
   { title: "Prague Medieval Magic", city: "Prague", address: "Old Town Square, Prague, Czech Republic", distance: 220, photo: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=800", desc: "Wander through cobblestone streets, Gothic cathedrals and baroque palaces in the fairy-tale city of Prague.", price: 329, maxGroupSize: 14, featured: false },
   { title: "Sydney Harbour & Beaches", city: "Sydney", address: "Circular Quay, Sydney, Australia", distance: 350, photo: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800", desc: "Iconic Opera House, Bondi Beach and the Blue Mountains make Sydney one of the world's greatest cities.", price: 549, maxGroupSize: 16, featured: true },
   { title: "Petra Rose City Jordan", city: "Petra", address: "Wadi Musa, Jordan", distance: 950, photo: "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?w=800", desc: "Walk through the Siq canyon to discover the rose-red city of Petra carved into sandstone cliffs.", price: 419, maxGroupSize: 12, featured: true },
   { title: "Vienna Classical Music Tour", city: "Vienna", address: "Ringstrasse, Vienna, Austria", distance: 280, photo: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=800", desc: "Follow in the footsteps of Mozart and Beethoven through imperial palaces and world-class concert halls.", price: 389, maxGroupSize: 12, featured: false },
   { title: "Bangkok Street Food & Temples", city: "Bangkok", address: "Khao San Road, Bangkok, Thailand", distance: 400, photo: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800", desc: "Explore glittering temples, floating markets and the vibrant street food scene of Thailand's capital.", price: 289, maxGroupSize: 18, featured: false },
   { title: "Havana Cuban Vibes", city: "Havana", address: "Malecon, Havana, Cuba", distance: 600, photo: "https://images.unsplash.com/photo-1500759285222-a95626359a09?w=800", desc: "Classic cars, salsa music and colorful colonial architecture make Havana one of a kind.", price: 369, maxGroupSize: 14, featured: false },
   { title: "Kyoto Traditional Japan", city: "Kyoto", address: "Gion District, Kyoto, Japan", distance: 280, photo: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800", desc: "Cherry blossoms, geisha districts and ancient Zen temples in Japan's most traditional city.", price: 529, maxGroupSize: 10, featured: true },
   { title: "Lisbon Atlantic Coast", city: "Lisbon", address: "Alfama, Lisbon, Portugal", distance: 200, photo: "https://images.unsplash.com/photo-1513735539098-542b9f9abd9a?w=800", desc: "Fado music, pastel de nata and stunning Atlantic viewpoints in Europe's sunniest capital.", price: 299, maxGroupSize: 16, featured: false },
   { title: "Phuket Island Hopping", city: "Phuket", address: "Patong Beach, Phuket, Thailand", distance: 450, photo: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800", desc: "Island hop between turquoise bays, limestone cliffs and hidden lagoons in southern Thailand.", price: 319, maxGroupSize: 14, featured: false },
   { title: "Amalfi Coast Drive", city: "Positano", address: "Amalfi Coast, Italy", distance: 180, photo: "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=800", desc: "Wind along dramatic cliffs above the sparkling Tyrrhenian Sea through Italy's most scenic coastline.", price: 469, maxGroupSize: 10, featured: true },
   { title: "Amsterdam Canals & Culture", city: "Amsterdam", address: "Jordaan, Amsterdam, Netherlands", distance: 160, photo: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800", desc: "Cycling along canals, world-class museums and tulip fields make Amsterdam endlessly charming.", price: 359, maxGroupSize: 14, featured: false },
   { title: "Serengeti Wildlife Safari", city: "Arusha", address: "Serengeti National Park, Tanzania", distance: 1400, photo: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800", desc: "Witness lions, elephants and wildebeest in the vast golden plains of the Serengeti.", price: 849, maxGroupSize: 8, featured: true },
   { title: "Buenos Aires & Tango", city: "Buenos Aires", address: "San Telmo, Buenos Aires, Argentina", distance: 800, photo: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=800", desc: "Passionate tango, world-class steakhouses and stunning European-style architecture in South America's Paris.", price: 439, maxGroupSize: 14, featured: false },
   { title: "Angkor Wat Sunrise", city: "Siem Reap", address: "Angkor Archaeological Park, Cambodia", distance: 900, photo: "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=800", desc: "Watch the sunrise over the world's largest religious monument — the iconic Angkor Wat temple complex.", price: 299, maxGroupSize: 12, featured: true },
   { title: "Fjords of Norway", city: "Bergen", address: "Sognefjord, Norway", distance: 700, photo: "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=800", desc: "Cruise through dramatic Norwegian fjords flanked by snow-capped mountains and cascading waterfalls.", price: 699, maxGroupSize: 10, featured: false },
   { title: "Mexico City Culture & Cuisine", city: "Mexico City", address: "Zocalo, Mexico City, Mexico", distance: 500, photo: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?w=800", desc: "Ancient Aztec ruins, vibrant murals, incredible street tacos and world-class museums in the Mexican capital.", price: 319, maxGroupSize: 16, featured: false },
   { title: "Zanzibar Spice Island", city: "Zanzibar", address: "Stone Town, Zanzibar, Tanzania", distance: 850, photo: "https://images.unsplash.com/photo-1474690870753-1b92efa1f2d8?w=800", desc: "Pristine white beaches, turquoise waters and a rich Arab-Swahili heritage on this magical island.", price: 499, maxGroupSize: 10, featured: false },
   { title: "Seoul K-Culture Experience", city: "Seoul", address: "Gangnam, Seoul, South Korea", distance: 350, photo: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=800", desc: "K-pop, ancient palaces, street food alleys and cutting-edge technology in vibrant Seoul.", price: 449, maxGroupSize: 14, featured: false },
   { title: "Scottish Highlands Adventure", city: "Inverness", address: "Loch Ness, Scotland, UK", distance: 400, photo: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", desc: "Misty glens, ancient castles and legendary Loch Ness in the wild and rugged Scottish Highlands.", price: 389, maxGroupSize: 12, featured: false },
   { title: "Galapagos Islands Expedition", city: "Puerto Ayora", address: "Santa Cruz Island, Galapagos, Ecuador", distance: 1500, photo: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800", desc: "Swim with sea lions, giant tortoises and unique wildlife that inspired Darwin's theory of evolution.", price: 1199, maxGroupSize: 6, featured: true },
   { title: "Rajasthan Royal India", city: "Jaipur", address: "Amer Fort, Jaipur, India", distance: 700, photo: "https://images.unsplash.com/photo-1477587458883-47145ed31fd5?w=800", desc: "Majestic forts, colorful bazaars and ornate palaces in the Pink City of Jaipur, India.", price: 359, maxGroupSize: 14, featured: false },
   { title: "Cappadocia Hot Air Balloon", city: "Goreme", address: "Cappadocia, Turkey", distance: 550, photo: "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?w=800", desc: "Float above fairy chimneys and lunar landscapes in a hot air balloon at sunrise over Cappadocia.", price: 589, maxGroupSize: 10, featured: true },
   { title: "Ha Long Bay Cruise", city: "Ha Long", address: "Ha Long Bay, Vietnam", distance: 900, photo: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800", desc: "Sail among thousands of emerald limestone islands and islets rising from the Gulf of Tonkin.", price: 379, maxGroupSize: 12, featured: false },
   { title: "Kruger National Park Safari", city: "Nelspruit", address: "Kruger National Park, South Africa", distance: 1100, photo: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800", desc: "One of Africa's greatest wildlife reserves — spot the Big Five in their natural habitat.", price: 729, maxGroupSize: 8, featured: false },
   { title: "Queenstown Adventure Capital", city: "Queenstown", address: "Queenstown, New Zealand", distance: 1800, photo: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800", desc: "Bungee jumping, skydiving and jet boating surrounded by stunning alpine scenery in New Zealand.", price: 679, maxGroupSize: 10, featured: true },
   { title: "Marrakech Medina Discovery", city: "Marrakech", address: "Djemaa el-Fna, Marrakech, Morocco", distance: 700, photo: "https://images.unsplash.com/photo-1539020140153-e479b8791e4e?w=800", desc: "Lose yourself in the labyrinthine souks, riads and vibrant square of Marrakech's ancient medina.", price: 319, maxGroupSize: 14, featured: false },
   { title: "Tuscany Wine & Countryside", city: "Florence", address: "Chianti, Tuscany, Italy", distance: 200, photo: "https://images.unsplash.com/photo-1523528283115-9bf9b1699245?w=800", desc: "Rolling vineyards, medieval hill towns, world-class wine and Renaissance art in beautiful Tuscany.", price: 479, maxGroupSize: 10, featured: false },
   { title: "Sri Lanka Tropical Discovery", city: "Colombo", address: "Sigiriya, Sri Lanka", distance: 750, photo: "https://images.unsplash.com/photo-1540591416-abcde61ab7c5?w=800", desc: "Ancient rock fortresses, tea plantations, elephant sanctuaries and pristine beaches on the Pearl of the Indian Ocean.", price: 399, maxGroupSize: 12, featured: false },
   { title: "Iguazu Falls Adventure", city: "Puerto Iguazu", address: "Iguazu National Park, Argentina", distance: 1300, photo: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800", desc: "Stand before one of the world's greatest natural wonders — the thundering Iguazu Falls.", price: 549, maxGroupSize: 12, featured: true },
   { title: "Copenhagen Hygge Tour", city: "Copenhagen", address: "Nyhavn, Copenhagen, Denmark", distance: 230, photo: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=800", desc: "Colorful canal houses, world-class Nordic cuisine and the happiest people on Earth.", price: 419, maxGroupSize: 12, featured: false },
   { title: "Phang Nga Bay Kayaking", city: "Phang Nga", address: "Phang Nga Bay, Thailand", distance: 500, photo: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800", desc: "Paddle through sea caves and hidden lagoons surrounded by dramatic limestone karsts.", price: 269, maxGroupSize: 10, featured: false },
   { title: "Colombian Coffee Region", city: "Manizales", address: "Coffee Triangle, Colombia", distance: 900, photo: "https://images.unsplash.com/photo-1510627489930-0c1b0bfb6785?w=800", desc: "Explore lush coffee farms, charming colonial towns and verdant Andean valleys in Colombia.", price: 349, maxGroupSize: 12, featured: false },
   { title: "Cinque Terre Coastal Walk", city: "La Spezia", address: "Cinque Terre, Italy", distance: 160, photo: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800", desc: "Hike along coastal trails connecting five colorful cliff-side villages on the Italian Riviera.", price: 359, maxGroupSize: 14, featured: false },
   { title: "Yellowstone Geothermal Park", city: "Jackson", address: "Yellowstone National Park, USA", distance: 800, photo: "https://images.unsplash.com/photo-1533130061792-64b345e4a833?w=800", desc: "Geysers, hot springs, bison herds and dramatic canyons in America's first national park.", price: 499, maxGroupSize: 12, featured: false },
   { title: "Cuba Trinidad Colonial", city: "Trinidad", address: "Trinidad, Cuba", distance: 650, photo: "https://images.unsplash.com/photo-1489516408517-0212dcaad6e4?w=800", desc: "UNESCO-listed colonial streets, salsa rhythms and pristine beaches near this perfectly preserved Cuban town.", price: 329, maxGroupSize: 12, featured: false },
   { title: "Mount Fuji & Hakone", city: "Hakone", address: "Mt. Fuji, Hakone, Japan", distance: 300, photo: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800", desc: "Iconic views of Mount Fuji, traditional ryokan inns and volcanic hot spring baths in Hakone.", price: 499, maxGroupSize: 10, featured: false },
   { title: "Namibia Desert Safari", city: "Windhoek", address: "Sossusvlei, Namibia", distance: 1500, photo: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800", desc: "Towering red sand dunes, salt pans and ancient desert wildlife in one of Africa's most dramatic landscapes.", price: 779, maxGroupSize: 8, featured: false },
   { title: "Mekong River Journey", city: "Luang Prabang", address: "Mekong River, Laos", distance: 1000, photo: "https://images.unsplash.com/photo-1552083375-1447ce886485?w=800", desc: "Glide along the sacred Mekong past golden temples, monks at dawn and traditional villages.", price: 319, maxGroupSize: 12, featured: false },
   { title: "Grand Canyon Rim to Rim", city: "Flagstaff", address: "Grand Canyon, Arizona, USA", distance: 700, photo: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=800", desc: "Hike through one billion years of geological history in the world's most famous canyon.", price: 459, maxGroupSize: 10, featured: true },
   { title: "Bhutan Kingdom of Happiness", city: "Thimphu", address: "Tiger's Nest, Bhutan", distance: 1200, photo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800", desc: "The world's happiest kingdom — majestic monasteries, pristine forests and Himalayan peaks.", price: 899, maxGroupSize: 8, featured: false },
   { title: "Coastal Croatia Island Sail", city: "Split", address: "Dalmatian Coast, Croatia", distance: 300, photo: "https://images.unsplash.com/photo-1555990538-1ebf3e089e3e?w=800", desc: "Sail the crystal-clear Adriatic, explore Roman ruins and island hop along Croatia's stunning coast.", price: 589, maxGroupSize: 10, featured: true },
   { title: "Borneo Rainforest Trek", city: "Kota Kinabalu", address: "Sabah, Borneo, Malaysia", distance: 1300, photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800", desc: "Spot orangutans, proboscis monkeys and pygmy elephants deep in one of Earth's oldest rainforests.", price: 649, maxGroupSize: 8, featured: false },
   { title: "Bruges Medieval Belgium", city: "Bruges", address: "Market Square, Bruges, Belgium", distance: 150, photo: "https://images.unsplash.com/photo-1491557345352-5929e343eb89?w=800", desc: "Medieval canals, chocolate shops and Gothic architecture in the perfectly preserved city of Bruges.", price: 289, maxGroupSize: 14, featured: false },
   { title: "Andalusia Flamenco & History", city: "Seville", address: "Alcazar, Seville, Spain", distance: 220, photo: "https://images.unsplash.com/photo-1559060017-445bc5f4c65e?w=800", desc: "Flamenco performances, Moorish palaces and orange-scented streets in the heart of Andalusia.", price: 349, maxGroupSize: 14, featured: false },
   { title: "Lofoten Islands Photography", city: "Svolvær", address: "Lofoten Islands, Norway", distance: 900, photo: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800", desc: "Dramatic peaks plunging into the Arctic Ocean, midnight sun and traditional fishing villages.", price: 719, maxGroupSize: 8, featured: false },
   { title: "Yucatan Mayan Ruins", city: "Mérida", address: "Chichen Itza, Mexico", distance: 600, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?w=800", desc: "Explore mighty Mayan pyramids, cenote swimming holes and the ancient city of Chichen Itza.", price: 369, maxGroupSize: 14, featured: false },
   { title: "Himalaya Base Camp Trek", city: "Kathmandu", address: "Everest Base Camp, Nepal", distance: 2800, photo: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800", desc: "Trek through Sherpa villages and rhododendron forests to the foot of the world's highest mountain.", price: 999, maxGroupSize: 8, featured: true },
   { title: "Seychelles Paradise Islands", city: "Mahé", address: "Praslin Island, Seychelles", distance: 1100, photo: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800", desc: "Granite boulders, powder-white beaches and rare black parrots in the jewel of the Indian Ocean.", price: 1099, maxGroupSize: 6, featured: false },
   { title: "Porto Wine & River", city: "Porto", address: "Ribeira, Porto, Portugal", distance: 170, photo: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800", desc: "Port wine cellars, azulejo tiles and the golden-lit Douro riverfront in one of Europe's finest cities.", price: 279, maxGroupSize: 14, featured: false },
   { title: "Alaska Wilderness Expedition", city: "Anchorage", address: "Denali National Park, Alaska, USA", distance: 2200, photo: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800", desc: "Glaciers, grizzly bears, bald eagles and the majestic Denali peak in America's final frontier.", price: 949, maxGroupSize: 8, featured: false },
]

// ─── USERS DATA ──────────────────────────────────────────────
const firstNames = ['Mohamed', 'Yasmine', 'Karim', 'Sara', 'Ahmed', 'Lina', 'Omar', 'Nadia', 'Youssef', 'Amira', 'James', 'Emma', 'Lucas', 'Olivia', 'Noah', 'Sophia', 'Liam', 'Mia', 'Ethan', 'Isabella']
const lastNames = ['Ben Ali', 'Trabelsi', 'Mansouri', 'Chaabane', 'Bouazizi', 'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Martinez', 'Davis', 'Wilson', 'Anderson']

const reviewTexts = [
   "Absolutely amazing experience! Would recommend to everyone.",
   "Great tour, very well organized. The guide was excellent.",
   "Breathtaking scenery and wonderful memories. Will come back!",
   "Fantastic value for money. Everything exceeded expectations.",
   "The best trip of my life. Perfectly planned from start to finish.",
   "Good experience overall. A few minor hiccups but nothing serious.",
   "Beautiful destination, professional staff. Highly recommended!",
   "An unforgettable adventure. The local food was incredible.",
   "Very well organized tour. The accommodations were top-notch.",
   "Loved every moment of this trip. The photos don't do it justice!",
   "Outstanding service and stunning views. 10/10 would book again.",
   "A magical experience. Our guide knew everything about the culture.",
   "Exceeded all my expectations. Can't wait to book another tour!",
   "Perfect family vacation. Kids loved every activity.",
   "Romantic and relaxing. Perfect for couples seeking adventure.",
]

const fullNames = ['Alice Martin', 'Bob Johnson', 'Claire Dupont', 'David Smith', 'Emma Brown', 'Frank Wilson', 'Grace Lee', 'Henry Davis', 'Irene Garcia', 'Jack Martinez', 'Katie Anderson', 'Leo Thomas', 'Maria Jackson', 'Nick White', 'Olivia Harris', 'Paul Lewis', 'Quinn Robinson', 'Rachel Walker', 'Sam Hall', 'Tina Young']

// ─── MAIN SEED ───────────────────────────────────────────────
export const seedDB = async () => {
   try {
      // Connection is already established by the main server
      console.log('🌱 Starting database seed...')

      // Check if collections already have data
      const userCount = await User.countDocuments()
      const tourCount = await Tour.countDocuments()
      const reviewCount = await Review.countDocuments()
      const bookingCount = await Booking.countDocuments()

      if (userCount > 0 && tourCount > 0 && reviewCount > 0 && bookingCount > 0) {
         console.log('⚠️  Collections already populated. Skipping seed.\n')
         console.log('📊 ─────────────────────────────────────')
         console.log(`   Tours:    ${tourCount}`)
         console.log(`   Reviews:  ${reviewCount}`)
         console.log(`   Bookings: ${bookingCount}`)
         console.log(`   Users:    ${userCount}`)
         console.log('─────────────────────────────────────────')
         return
      }

      console.log('🌱 Collections are empty. Starting seed...\n')

      // ── Seed Users ──
      const usersToInsert = []
      for (let i = 0; i < 30; i++) {
         const firstName = pick(firstNames)
         const lastName = pick(lastNames)
         usersToInsert.push({
            username: `${firstName.toLowerCase()}${i}`,
            email: `user${i}@tourstravel.com`,
            password: '$2b$10$hashedpassword12345678901234567890', // hashed placeholder
            photo: `https://i.pravatar.cc/150?img=${(i % 70) + 1}`,
            role: i === 0 ? 'admin' : 'user',
         })
      }
      const users = await User.insertMany(usersToInsert)
      console.log(`👥 ${users.length} users inserted`)

      // ── Seed Tours + Reviews ──
      const insertedTours = []
      for (const tourData of toursData) {
         // Create reviews for this tour
         const reviewCount = rand(5, 15)
         const reviewDocs = []
         for (let r = 0; r < reviewCount; r++) {
            reviewDocs.push({
               productId: new mongoose.Types.ObjectId(), // will update after tour insert
               username: pick(firstNames),
               reviewText: pick(reviewTexts),
               rating: rand(3, 5),
            })
         }
         const savedReviews = await Review.insertMany(reviewDocs)
         const reviewIds = savedReviews.map(r => r._id)

         const tour = new Tour({
            ...tourData,
            reviews: reviewIds,
         })
         const savedTour = await tour.save()

         // Update reviews with correct productId
         await Review.updateMany(
            { _id: { $in: reviewIds } },
            { $set: { productId: savedTour._id } }
         )

         insertedTours.push(savedTour)
      }
      console.log(`🗺️  ${insertedTours.length} tours inserted`)
      console.log(`⭐  ${await Review.countDocuments()} reviews inserted`)

      // ── Seed Bookings ──
      const bookingsToInsert = []
      const statuses = ['confirmed', 'pending']
      for (let b = 0; b < 80; b++) {
         const user = pick(users)
         const tour = pick(insertedTours)
         bookingsToInsert.push({
            userId: user._id.toString(),
            userEmail: user.email,
            tourId: tour._id,
            tourName: tour.title,
            photo: tour.photo,
            fullName: pick(fullNames),
            guestSize: rand(1, 6),
            phone: parseInt(`+216${rand(20000000, 99999999)}`),
            bookAt: randDate(new Date(2024, 0, 1), new Date(2025, 11, 31)),
         })
      }
      const bookings = await Booking.insertMany(bookingsToInsert)
      console.log(`📅 ${bookings.length} bookings inserted`)

      // ── Summary ──
      console.log('\n🌱 ─────────────────────────────────────')
      console.log(`   Tours:    ${await Tour.countDocuments()}`)
      console.log(`   Reviews:  ${await Review.countDocuments()}`)
      console.log(`   Bookings: ${await Booking.countDocuments()}`)
      console.log(`   Users:    ${await User.countDocuments()}`)
      console.log('─────────────────────────────────────────')
      console.log('✅ Database seeded successfully!\n')
   } catch (error) {
      console.error('❌ Seed failed:', error.message)
      process.exit(1)
   }
}
