import type { Itinerary } from "./types";

export const itineraries: Itinerary[] = [
  {
    "slug": "paris-3-day",
    "title": "Paris in 3 Days",
    "destination": "Paris",
    "destinationHref": "/destinations/cities/paris",
    "durationDays": 3,
    "travellerType": "First time visitors and couples",
    "overview": "Three days covering the classic sights by neighbourhood, with time for markets, gardens and long cafe stops. Book timed tickets for major sights as soon as dates are fixed.",
    "budgetNote": "Planning estimate guidance only: costs vary by season, booking timing and travel style, so check current prices for flights, stays, transport passes and timed tickets before committing. Budget separately for food, local transport and one contingency amount.",
    "days": [
      {
        "title": "Classic Paris and the Seine",
        "morning": "Start early at a major landmark you booked ahead, then walk the riverbanks and bridges while the city wakes.",
        "afternoon": "Explore the historic centre and island churches, with a museum or garden break in between.",
        "evening": "Dinner in a neighbourhood bistro away from the main sights, then an evening river walk.",
        "transport": "Metro and walking; group sights by area to avoid cross city rides.",
        "food": "Bakery breakfast, market picnic supplies, bistro dinner booked ahead."
      },
      {
        "title": "Art, gardens and neighbourhoods",
        "morning": "Visit a great art museum at opening time and choose a few galleries rather than everything.",
        "afternoon": "Wander a garden or park, then explore a residential neighbourhood of markets and small shops.",
        "evening": "Climb to a viewpoint for sunset if weather is clear, then eat locally nearby.",
        "transport": "Metro to the museum, walk the rest of the day.",
        "food": "Cafe breakfast, set lunch menu for value, neighbourhood dinner."
      },
      {
        "title": "Montmartre style hills and departure",
        "morning": "Explore a hilltop neighbourhood early before crowds, with coffee and a bakery stop.",
        "afternoon": "Browse markets or a final museum, and revisit a favourite street or garden.",
        "evening": "Early dinner near your stay before departure, or a last evening stroll if leaving next morning.",
        "transport": "Metro and walking; allow generous time to the airport or station.",
        "food": "Market snacks, pastry stop, simple final dinner."
      }
    ],
    "staySuggestions": [
      "Le Marais for central walking and food",
      "Saint Germain for classic cafe streets",
      "Bastille area for markets and local life",
      "Near a metro interchange for easy arrivals"
    ],
    "tips": [
      "Book timed entry for headline sights early",
      "Visit major sights at opening or late afternoon",
      "Learn basic French greetings and thanks",
      "Keep one afternoon unplanned"
    ],
    "alternatives": [
      "Swap a museum day for Versailles as a full day trip",
      "In good weather, replace indoor time with gardens and river walks",
      "Food lovers can add a market based cooking class"
    ],
    "gradient": [
      "#2b4c7e",
      "#e8a87c"
    ]
  },
  {
    "slug": "italy-7-day",
    "title": "Italy in 7 Days: Rome, Florence and Venice",
    "destination": "Italy",
    "destinationHref": "/destinations/countries/italy",
    "durationDays": 7,
    "travellerType": "First time visitors, couples and culture lovers",
    "overview": "A classic first route linking Rome, Florence and Venice by train, balancing ancient sights, Renaissance art and canal wandering with proper food stops.",
    "budgetNote": "Planning estimate guidance only: costs vary by season, booking timing and travel style, so check current prices for flights, stays, transport passes and timed tickets before committing. Budget separately for food, local transport and one contingency amount.",
    "days": [
      {
        "title": "Arrive in Rome",
        "morning": "Arrive, settle into your neighbourhood, and take a gentle orientation walk.",
        "afternoon": "Visit a major ancient site area with a booked entry or guided walk.",
        "evening": "Dinner in a local trattoria away from the busiest squares.",
        "transport": "Airport train or transfer, then walking and metro.",
        "food": "Espresso and pastry, simple pasta dinner."
      },
      {
        "title": "Ancient Rome in depth",
        "morning": "Explore the great ancient monuments early with timed tickets.",
        "afternoon": "Museums or a historic neighbourhood walk, with a long lunch break.",
        "evening": "Evening stroll through illuminated piazzas and fountains.",
        "transport": "Walking and metro between clusters.",
        "food": "Market snacks, Roman specialities at dinner."
      },
      {
        "title": "Vatican area and Trastevere style evenings",
        "morning": "Visit the Vatican area sights you booked ahead, arriving early.",
        "afternoon": "Cross the river for neighbourhood streets, churches and cafes.",
        "evening": "Dinner in a lively local quarter with an evening gelato walk.",
        "transport": "Metro or bus to the Vatican area, walk back across bridges.",
        "food": "Bakery breakfast, neighbourhood trattoria dinner."
      },
      {
        "title": "Train to Florence",
        "morning": "Morning train to Florence, check in, and walk the historic centre.",
        "afternoon": "Cathedral area and a first museum or artisan quarter.",
        "evening": "Sunset viewpoint over the city, then dinner in a local osteria.",
        "transport": "Direct high speed train, walking in Florence.",
        "food": "Station coffee, Tuscan lunch, osteria dinner."
      },
      {
        "title": "Florence art and food",
        "morning": "Major art museum at opening with booked tickets, choosing highlights.",
        "afternoon": "Market hall lunch, leather and craft streets, garden or river walk.",
        "evening": "Cooking class or a long dinner featuring regional dishes.",
        "transport": "Walking everywhere in the centre.",
        "food": "Market tastings, regional Tuscan dinner."
      },
      {
        "title": "Train to Venice",
        "morning": "Train to Venice, arrive by water or on foot to your stay, and orient by canal.",
        "afternoon": "Main square and basilica area with booked entry, then quieter back streets.",
        "evening": "Evening canal side walk and dinner away from the busiest routes.",
        "transport": "Train plus vaporetto water bus or walking.",
        "food": "Cicchetti snacks, seafood or Venetian specialities."
      },
      {
        "title": "Venice islands or slow departure",
        "morning": "Visit a lagoon island by boat or explore artisan neighbourhoods.",
        "afternoon": "Final museum, market or gondola area walk, with time for souvenirs.",
        "evening": "Departure transfer with generous buffer, or a last canal side dinner.",
        "transport": "Vaporetto and airport or station transfer.",
        "food": "Bakery breakfast, market lunch, farewell dinner if staying."
      }
    ],
    "staySuggestions": [
      "Rome: Monti or Trastevere style neighbourhoods",
      "Florence: historic centre or Oltrarno across the river",
      "Venice: Cannaregio or Dorsoduro for quieter evenings"
    ],
    "tips": [
      "Book major sights and trains ahead in peak season",
      "Travel light for stairs, bridges and cobbles",
      "Eat lunch as the main meal for value",
      "Validate or tap transport tickets as required"
    ],
    "alternatives": [
      "Add a Tuscan hill town day from Florence instead of a museum day",
      "Swap Venice for Bologna or Naples on a food focused route",
      "Extend Rome by a day and shorten Florence if ancient history is the priority"
    ],
    "gradient": [
      "#7a3b2e",
      "#e6c07a"
    ]
  },
  {
    "slug": "japan-10-day",
    "title": "Japan in 10 Days: Tokyo, Hakone, Kyoto and Osaka",
    "destination": "Japan",
    "destinationHref": "/destinations/countries/japan",
    "durationDays": 10,
    "travellerType": "First time visitors and culture lovers",
    "overview": "Ten days from Tokyo energy to Kyoto temples, with a mountain and lake break, efficient trains, and food treated as a headline attraction.",
    "budgetNote": "Planning estimate guidance only: costs vary by season, booking timing and travel style, so check current prices for flights, stays, transport passes and timed tickets before committing. Budget separately for food, local transport and one contingency amount.",
    "days": [
      {
        "title": "Arrive in Tokyo",
        "morning": "Arrive, transfer to your neighbourhood, and rest or take a short walk.",
        "afternoon": "Explore local streets, a shrine or park, and learn the transport system.",
        "evening": "Casual dinner near your stay and an early night.",
        "transport": "Airport train or bus, then metro.",
        "food": "Convenience store breakfast discovery, noodle dinner."
      },
      {
        "title": "Tokyo neighbourhoods",
        "morning": "Visit a famous shrine and park area early.",
        "afternoon": "Explore a shopping and youth culture district, then a quieter neighbourhood.",
        "evening": "Viewpoint at sunset and dinner in a lively food street.",
        "transport": "Metro and walking between districts.",
        "food": "Bakery or cafe breakfast, market snacks, izakaya style dinner."
      },
      {
        "title": "Tokyo museums and markets",
        "morning": "Market morning for breakfast and tastings.",
        "afternoon": "Museum or garden afternoon matched to your interests.",
        "evening": "River or bay area evening walk and dinner.",
        "transport": "Metro day pass if you will ride often.",
        "food": "Market breakfast, set lunch, regional dinner."
      },
      {
        "title": "Day trip or deeper Tokyo",
        "morning": "Choose a nearby historic town day trip or a second museum district.",
        "afternoon": "Temples, old streets or modern architecture, at an easy pace.",
        "evening": "Return to Tokyo for a favourite neighbourhood dinner.",
        "transport": "Local trains for day trips, metro in the city.",
        "food": "Local specialities at lunch, casual dinner."
      },
      {
        "title": "To Hakone and the lakes",
        "morning": "Travel to the Hakone area and check into a ryokan style stay if chosen.",
        "afternoon": "Lake, ropeway or open air museum time, weather permitting.",
        "evening": "Onsen bathing where available and a relaxed dinner.",
        "transport": "Trains and local buses or ropeways; check passes.",
        "food": "Mountain area lunch, set dinner at your stay."
      },
      {
        "title": "Onward to Kyoto",
        "morning": "Morning views if clear, then travel to Kyoto by shinkansen.",
        "afternoon": "Settle in and walk a historic lane or riverside area.",
        "evening": "Evening in a traditional entertainment district, respectfully.",
        "transport": "Shinkansen bullet train, Kyoto buses and walking.",
        "food": "Station bento on the train, Kyoto dinner."
      },
      {
        "title": "Kyoto temples east side",
        "morning": "Early temple visits before crowds, with garden time.",
        "afternoon": "Old streets, craft shops and a tea house break.",
        "evening": "Dinner in a local neighbourhood away from the busiest lanes.",
        "transport": "Walking and buses; start early.",
        "food": "Japanese breakfast, temple area lunch, local dinner."
      },
      {
        "title": "Kyoto west side and bamboo groves",
        "morning": "Bamboo grove and temples early in the morning.",
        "afternoon": "River area, monkeys or gardens depending on energy and season.",
        "evening": "Cooking class or a long dinner featuring Kyoto cuisine.",
        "transport": "Trains and walking in the west of the city.",
        "food": "Cafe breakfast, noodle lunch, kaiseki style or casual dinner."
      },
      {
        "title": "Osaka food day",
        "morning": "Train to Osaka and explore the castle area or a museum.",
        "afternoon": "Shopping arcades and neighbourhood wandering.",
        "evening": "Street food evening in the famous entertainment district.",
        "transport": "Short train from Kyoto, Osaka metro.",
        "food": "Takoyaki and street snacks, lively dinner."
      },
      {
        "title": "Final morning and departure",
        "morning": "Slow breakfast and a final shrine, garden or market visit.",
        "afternoon": "Last souvenirs and a relaxed lunch.",
        "evening": "Departure transfer with generous buffer.",
        "transport": "Airport train or bus from Osaka or Kyoto.",
        "food": "Bakery breakfast, farewell lunch."
      }
    ],
    "staySuggestions": [
      "Tokyo: Shinjuku, Asakusa or Ikebukuro areas near stations",
      "Hakone: near a station or lake with onsen access",
      "Kyoto: downtown or near the station for transport",
      "Osaka: Namba or Umeda for food and trains"
    ],
    "tips": [
      "Book shinkansen seats and popular sights ahead in peak seasons",
      "Carry cash for small shrines, markets and buses",
      "Learn basic Japanese greetings and thanks",
      "Send luggage ahead between cities where services allow"
    ],
    "alternatives": [
      "Swap Hakone for a Nikko day trip from Tokyo",
      "Add Hiroshima and Miyajima by extending to twelve days",
      "Replace Osaka with Nara for temples and deer park"
    ],
    "gradient": [
      "#8e2f4f",
      "#f2b8c6"
    ]
  },
  {
    "slug": "dubai-3-day",
    "title": "Dubai in 3 Days",
    "destination": "Dubai",
    "destinationHref": "/destinations/cities/dubai",
    "durationDays": 3,
    "travellerType": "First time visitors, couples and stopover travellers",
    "overview": "Three days balancing old Dubai creeks and souks, modern landmarks and desert or beach time, planned around heat and booking requirements.",
    "budgetNote": "Planning estimate guidance only: costs vary by season, booking timing and travel style, so check current prices for flights, stays, transport passes and timed tickets before committing. Budget separately for food, local transport and one contingency amount.",
    "days": [
      {
        "title": "Old Dubai and the creek",
        "morning": "Explore historic neighbourhoods, museums and creek side streets early.",
        "afternoon": "Cross the creek by traditional boat and browse spice and gold souks.",
        "evening": "Dinner by the creek or in a local restaurant district.",
        "transport": "Metro, abra boats and walking; start early in hot months.",
        "food": "Arabic breakfast, market snacks, grilled dinner."
      },
      {
        "title": "Modern landmarks",
        "morning": "Visit a headline viewpoint or landmark with booked tickets.",
        "afternoon": "Mall, aquarium or indoor attractions during the hottest hours.",
        "evening": "Fountain area and dinner with skyline views.",
        "transport": "Metro and taxis between districts.",
        "food": "Cafe breakfast, food hall lunch, skyline dinner."
      },
      {
        "title": "Beach or desert",
        "morning": "Beach morning with shade and swimming where conditions allow.",
        "afternoon": "Choose a desert excursion with a reputable operator or a relaxed marina afternoon.",
        "evening": "Final dinner and evening walk before departure.",
        "transport": "Taxis or metro; desert tours usually include transfers.",
        "food": "Beach cafe lunch, farewell dinner."
      }
    ],
    "staySuggestions": [
      "Downtown for landmarks and metro access",
      "Deira or Bur Dubai for old city character and value",
      "Marina or JBR area for beach and evening walks"
    ],
    "tips": [
      "Book headline viewpoints ahead",
      "Plan outdoor time early or late in hot months",
      "Dress modestly in traditional and religious areas",
      "Check desert tour safety, inclusions and cancellation terms"
    ],
    "alternatives": [
      "Swap beach time for a full desert day with overnight camp",
      "Add Abu Dhabi as a long day trip if staying longer",
      "In cooler months, add more outdoor markets and walking"
    ],
    "gradient": [
      "#b7791f",
      "#2a6f77"
    ]
  },
  {
    "slug": "london-5-day",
    "title": "London in 5 Days",
    "destination": "London",
    "destinationHref": "/destinations/cities/london",
    "durationDays": 5,
    "travellerType": "First time visitors and families",
    "overview": "Five days of landmarks, free museums, markets and neighbourhoods, grouped by area and using public transport like a local.",
    "budgetNote": "Planning estimate guidance only: costs vary by season, booking timing and travel style, so check current prices for flights, stays, transport passes and timed tickets before committing. Budget separately for food, local transport and one contingency amount.",
    "days": [
      {
        "title": "Westminster and the river",
        "morning": "Walk the Westminster landmark area and river bridges early.",
        "afternoon": "A major museum or abbey visit with booked entry where needed.",
        "evening": "Theatre district dinner or an evening river walk.",
        "transport": "Tube and walking; use contactless payment.",
        "food": "Bakery breakfast, museum cafe lunch, pub or restaurant dinner."
      },
      {
        "title": "Museums and Bloomsbury style streets",
        "morning": "A great free museum at opening, choosing a few galleries.",
        "afternoon": "Bookshops, squares and a second smaller museum or gallery.",
        "evening": "Dinner in a lively central neighbourhood.",
        "transport": "Tube between clusters, walking within them.",
        "food": "Cafe breakfast, set lunch, neighbourhood dinner."
      },
      {
        "title": "The City and markets",
        "morning": "Historic City streets, cathedral area and viewpoints.",
        "afternoon": "Borough style food market lunch and riverbank walk.",
        "evening": "Evening in a market or theatre area.",
        "transport": "Tube and walking across bridges.",
        "food": "Market tastings, riverside dinner."
      },
      {
        "title": "Neighbourhood London",
        "morning": "Explore a residential neighbourhood with markets and independent shops.",
        "afternoon": "Park time, a canal walk or a local museum.",
        "evening": "Pub dinner or a cooking class evening.",
        "transport": "Tube or bus to the neighbourhood, walk locally.",
        "food": "Neighbourhood cafe, market lunch, pub dinner."
      },
      {
        "title": "Day trip or favourites revisited",
        "morning": "Choose a day trip by train or revisit a favourite museum or park.",
        "afternoon": "Final shopping, souvenirs and a relaxed lunch.",
        "evening": "Departure with generous airport or station buffer.",
        "transport": "Trains for day trips, Tube and airport links.",
        "food": "Full breakfast, farewell lunch."
      }
    ],
    "staySuggestions": [
      "Bloomsbury or Fitzrovia for central calm",
      "South Bank or Waterloo for river and transport",
      "Islington or Hackney areas for local life and food"
    ],
    "tips": [
      "Book theatre and headline sights ahead",
      "Many national museums are free; book timed entry where offered",
      "Use contactless payment on transport",
      "Carry layers and rain protection year round"
    ],
    "alternatives": [
      "Swap a city day for Oxford, Cambridge, Bath or Greenwich",
      "Families can add a zoo, aquarium or hands on museum day",
      "Football fans can plan around a stadium tour on non match days"
    ],
    "gradient": [
      "#334155",
      "#b91c1c"
    ]
  },
  {
    "slug": "switzerland-5-day",
    "title": "Switzerland in 5 Days by Train",
    "destination": "Switzerland",
    "destinationHref": "/destinations/countries/switzerland",
    "durationDays": 5,
    "travellerType": "Couples, photographers and rail lovers",
    "overview": "Five days linking a lakeside city, mountain villages and scenic rail journeys, with flexible plans for alpine weather.",
    "budgetNote": "Planning estimate guidance only: costs vary by season, booking timing and travel style, so check current prices for flights, stays, transport passes and timed tickets before committing. Budget separately for food, local transport and one contingency amount.",
    "days": [
      {
        "title": "Arrive in a lakeside city",
        "morning": "Arrive by train, settle in, and walk the old town and lakefront.",
        "afternoon": "Museum, church towers or a short lake boat ride.",
        "evening": "Dinner in the old town with local specialities.",
        "transport": "Trains and trams; consider a travel pass for the route.",
        "food": "Bakery breakfast, cafe lunch, Swiss dinner."
      },
      {
        "title": "To the mountains",
        "morning": "Scenic train journey into the mountains with window time planned.",
        "afternoon": "Village walk, waterfall or viewpoint matched to weather.",
        "evening": "Cosy dinner and early night in the mountains.",
        "transport": "Panoramic trains and local buses; reserve seats where required.",
        "food": "Station snacks, mountain restaurant lunch, village dinner."
      },
      {
        "title": "Mountain day, weather led",
        "morning": "Cable car or mountain railway to high viewpoints if skies are clear.",
        "afternoon": "Hike a graded trail or take a lake boat and village walk.",
        "evening": "Fondue or regional dinner and stargazing if clear.",
        "transport": "Cable cars, boats and walking; check operating seasons.",
        "food": "Mountain hut lunch, regional dinner."
      },
      {
        "title": "Scenic rail to a second base",
        "morning": "Famous scenic rail segment or a lake and pass route.",
        "afternoon": "Explore the new town, castle or lakeside promenade.",
        "evening": "Evening walk and dinner by the water.",
        "transport": "Reserved scenic trains where needed.",
        "food": "Train picnic from a station shop, lakeside dinner."
      },
      {
        "title": "Final views and departure",
        "morning": "Slow breakfast and a last viewpoint, market or museum.",
        "afternoon": "Souvenirs and a relaxed lunch.",
        "evening": "Train to departure airport or onward city with buffer.",
        "transport": "Trains throughout; keep connections generous.",
        "food": "Bakery breakfast, farewell lunch."
      }
    ],
    "staySuggestions": [
      "Lucerne or Zurich areas for arrival ease",
      "Interlaken or a Bernese Oberland village for mountains",
      "Montreux or Lugano areas for lake and mild weather"
    ],
    "tips": [
      "Compare rail passes against point to point fares",
      "Reserve scenic train seats where required",
      "Plan mountain days around forecasts",
      "Pack layers for altitude even in summer"
    ],
    "alternatives": [
      "Swap a mountain day for a lake boat and castle day in poor weather",
      "Add Zermatt by extending to seven days",
      "Winter version centres on ski villages and lessons"
    ],
    "gradient": [
      "#991b1b",
      "#e5e7eb"
    ]
  },
  {
    "slug": "thailand-14-day",
    "title": "Thailand in 14 Days: Bangkok, North and Islands",
    "destination": "Thailand",
    "destinationHref": "/destinations/countries/thailand",
    "durationDays": 14,
    "travellerType": "Backpackers, couples and first time visitors",
    "overview": "Two weeks from Bangkok temples and food to northern mountains and southern islands, paced with rest days and sensible transport choices.",
    "budgetNote": "Planning estimate guidance only: costs vary by season, booking timing and travel style, so check current prices for flights, stays, transport passes and timed tickets before committing. Budget separately for food, local transport and one contingency amount.",
    "days": [
      {
        "title": "Arrive in Bangkok",
        "morning": "Arrive, settle near transport, and take a gentle neighbourhood walk.",
        "afternoon": "Canal or river orientation and a first temple visit.",
        "evening": "Street food dinner in a lively local area.",
        "transport": "Airport rail or taxi, metro and boats.",
        "food": "Noodle soup, street food tastings."
      },
      {
        "title": "Bangkok temples and river",
        "morning": "Major temple complex early with dress code respected.",
        "afternoon": "River boats, old town streets and a museum or market.",
        "evening": "Evening food street or rooftop view.",
        "transport": "Boats, metro and walking.",
        "food": "Market breakfast, riverside lunch, street dinner."
      },
      {
        "title": "Bangkok markets and cooking",
        "morning": "Market morning with a cooking class if booked.",
        "afternoon": "Shopping, massage or a park break in the heat.",
        "evening": "Night market dinner and souvenirs.",
        "transport": "Metro and taxis via reputable apps or meters.",
        "food": "Cooking class lunch, night market dinner."
      },
      {
        "title": "Day trip from Bangkok",
        "morning": "Historic former capital or floating market day trip by train or tour.",
        "afternoon": "Temples, ruins or canals depending on the trip chosen.",
        "evening": "Return to Bangkok for a relaxed dinner.",
        "transport": "Train or organised transport; start early.",
        "food": "Local lunch on the trip, casual dinner."
      },
      {
        "title": "Fly or train north",
        "morning": "Travel to Chiang Mai and settle into the old city area.",
        "afternoon": "Temple walk and cafe time at an easy pace.",
        "evening": "Night market dinner and crafts browsing.",
        "transport": "Domestic flight or overnight train, local transport.",
        "food": "Station or airport snacks, northern Thai dinner."
      },
      {
        "title": "Chiang Mai old city",
        "morning": "Temples and city walls in the morning cool.",
        "afternoon": "Cooking class, massage or museum afternoon.",
        "evening": "Evening market and live music area.",
        "transport": "Walking and songthaew shared taxis.",
        "food": "Khao soi lunch, market dinner."
      },
      {
        "title": "Mountains and ethical nature",
        "morning": "Day trip to a national park, waterfall or mountain temple.",
        "afternoon": "Nature walk with a local guide; choose wildlife activities with strong welfare standards.",
        "evening": "Restful evening and early night.",
        "transport": "Organised transport or private driver for mountain roads.",
        "food": "Local lunch, simple dinner."
      },
      {
        "title": "Slow northern day",
        "morning": "Cafe morning and artisan neighbourhood exploring.",
        "afternoon": "Spa, yoga or a second cooking or craft workshop.",
        "evening": "Farewell northern dinner.",
        "transport": "Walking and local taxis.",
        "food": "Bakery breakfast, cafe lunch, special dinner."
      },
      {
        "title": "Travel south to the islands",
        "morning": "Flight or combined transport to the south and ferry to your island.",
        "afternoon": "Beach walk, swim where conditions allow, and settle in.",
        "evening": "Seafood dinner by the shore.",
        "transport": "Flight plus ferry or bus; build weather buffer.",
        "food": "Travel snacks, beachfront dinner."
      },
      {
        "title": "Island beach day",
        "morning": "Slow breakfast and a calm bay for swimming.",
        "afternoon": "Snorkelling trip with a reputable operator or beach rest.",
        "evening": "Sunset viewpoint and night market dinner.",
        "transport": "Walking, scooters only if licensed and insured, or local taxis.",
        "food": "Fruit and coffee, beach lunch, market dinner."
      },
      {
        "title": "Boat trip and reefs",
        "morning": "Island hopping or reef snorkelling with safety briefings.",
        "afternoon": "Beach time on a quieter shore, respecting marine rules.",
        "evening": "Relaxed dinner and early night.",
        "transport": "Boats; check weather and life jackets.",
        "food": "Boat trip lunch, local restaurant dinner."
      },
      {
        "title": "Island slow day",
        "morning": "Yoga, massage or a coastal walk.",
        "afternoon": "Cooking class, village visit or simply the beach.",
        "evening": "Sunset drinks without excess and a favourite restaurant return.",
        "transport": "Walking and local transport.",
        "food": "Cafe breakfast, village lunch, farewell island dinner."
      },
      {
        "title": "Return to Bangkok",
        "morning": "Ferry and flight or train back to Bangkok, settle near transport.",
        "afternoon": "Final shopping, spa or a favourite neighbourhood revisit.",
        "evening": "Last street food dinner and packing.",
        "transport": "Ferry plus flight; keep buffers generous.",
        "food": "Travel lunch, street food farewell."
      },
      {
        "title": "Departure day",
        "morning": "Slow breakfast and a final market or temple visit if time allows.",
        "afternoon": "Souvenirs, lunch and rest before the airport.",
        "evening": "Departure transfer with generous buffer.",
        "transport": "Airport rail or taxi.",
        "food": "Bakery breakfast, farewell lunch."
      }
    ],
    "staySuggestions": [
      "Bangkok: near metro or river piers",
      "Chiang Mai: old city or Nimman area",
      "Islands: near a calm beach and pier, away from party strips if rest matters"
    ],
    "tips": [
      "Respect temple dress codes and royal imagery laws",
      "Choose wildlife activities with clear welfare standards",
      "Check ferry weather and build buffers before flights",
      "Carry small notes for markets and transport"
    ],
    "alternatives": [
      "Swap islands for a second northern base such as Pai or Chiang Rai",
      "Divers can centre the south on a recognised dive island",
      "In rainy season, favour Gulf islands or more northern time after checking patterns"
    ],
    "gradient": [
      "#0f766e",
      "#f59e0b"
    ]
  },
  {
    "slug": "new-york-3-day",
    "title": "New York City in 3 Days",
    "destination": "New York City",
    "destinationHref": "/destinations/cities/new-york",
    "durationDays": 3,
    "travellerType": "First time visitors and city lovers",
    "overview": "Three packed but walkable days grouping Manhattan landmarks, museums, neighbourhoods and skyline views by area.",
    "budgetNote": "Planning estimate guidance only: costs vary by season, booking timing and travel style, so check current prices for flights, stays, transport passes and timed tickets before committing. Budget separately for food, local transport and one contingency amount.",
    "days": [
      {
        "title": "Classic Manhattan",
        "morning": "Landmark avenue walk and a major viewpoint with booked tickets.",
        "afternoon": "Central park time and a museum or neighbourhood lunch.",
        "evening": "Theatre district evening or a skyline dinner.",
        "transport": "Subway and walking; use contactless payment.",
        "food": "Bagel breakfast, deli lunch, pre theatre dinner."
      },
      {
        "title": "Downtown and the harbour",
        "morning": "Historic downtown, memorial area with respect, and harbour views.",
        "afternoon": "Ferry views or a bridge walk, then food market lunch.",
        "evening": "Dinner in a lively downtown neighbourhood.",
        "transport": "Subway downtown, walking and ferries.",
        "food": "Coffee and pastry, market lunch, neighbourhood dinner."
      },
      {
        "title": "Neighbourhoods and museums",
        "morning": "A great museum at opening or a borough neighbourhood explore.",
        "afternoon": "Markets, independent shops and a park or waterfront walk.",
        "evening": "Final skyline view and farewell dinner before departure.",
        "transport": "Subway between boroughs; allow airport buffer.",
        "food": "Brunch, food hall lunch, farewell dinner."
      }
    ],
    "staySuggestions": [
      "Midtown near subway lines for first visits",
      "Lower Manhattan for downtown sights and ferries",
      "Brooklyn neighbourhoods near subway for local life"
    ],
    "tips": [
      "Book viewpoints, theatre and headline museums ahead",
      "Walk avenues in clusters to save subway hops",
      "Check museum free or pay what you wish policies where offered",
      "Keep valuables secure in crowds and on transit"
    ],
    "alternatives": [
      "Swap a museum day for a full Brooklyn day",
      "Sports fans can plan around a game if schedules align",
      "In winter, centre days on museums, theatre and indoor markets"
    ],
    "gradient": [
      "#1e3a8a",
      "#f97316"
    ]
  }
];
