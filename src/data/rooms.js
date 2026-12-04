export const rooms = [
  {
    id: 'kitchen',
    name: 'Kitchen',
    image: '/images/kitchen.svg',
    estimatedMinutes: 45,
    supplies: [
      'Dish soap',
      'Non-scratch sponge or dish brush',
      'Microfiber cloths',
      'All-purpose cleaner labeled safe for food-prep surfaces',
      'Clean dish towel',
      'Broom or vacuum',
      'Mop and floor cleaner suitable for the floor',
      'Trash bag',
    ],
    safetyNotes: [
      'Use a cleaner labeled safe for food-prep surfaces. Rinse surfaces if its label directs you to.',
    ],
    tasks: [
      {
        id: 'kitchen-clear-food-and-trash',
        title: 'Put away food and remove trash',
        instructions: 'Store food, discard expired scraps, and clear the counters.',
        estimatedMinutes: 5,
      },
      {
        id: 'kitchen-wash-dishes',
        title: 'Wash the dishes',
        instructions: 'Load the dishwasher or wash dishes with dish soap, then leave them to dry.',
        estimatedMinutes: 10,
      },
      {
        id: 'kitchen-clean-microwave',
        title: 'Clean the microwave',
        instructions:
          'Wipe the inside, turntable, handle, and outside with a suitable cloth and cleaner.',
        estimatedMinutes: 4,
      },
      {
        id: 'kitchen-clean-stovetop',
        title: 'Clean the stovetop',
        instructions: 'Make sure it is cool, then wipe the surface, knobs, and nearby splatters.',
        estimatedMinutes: 7,
      },
      {
        id: 'kitchen-wipe-counters',
        title: 'Wipe counters and backsplash',
        instructions:
          'Clean crumbs and spills, then wipe the counters and backsplash with a surface-safe cleaner.',
        estimatedMinutes: 6,
      },
      {
        id: 'kitchen-clean-sink',
        title: 'Clean the sink and faucet',
        instructions:
          'Scrub the basin and faucet with dish soap or a suitable cleaner, then rinse and dry.',
        estimatedMinutes: 5,
      },
      {
        id: 'kitchen-wipe-handles',
        title: 'Wipe appliance and cabinet handles',
        instructions: 'Wipe refrigerator, oven, dishwasher, and cabinet handles.',
        estimatedMinutes: 3,
      },
      {
        id: 'kitchen-clean-floor',
        title: 'Clean the floor',
        instructions:
          'Sweep or vacuum crumbs, then mop with a floor cleaner suitable for the surface.',
        estimatedMinutes: 5,
      },
    ],
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    image: '/images/bedroom.svg',
    estimatedMinutes: 30,
    supplies: [
      'Laundry basket',
      'Clean sheets and pillowcases',
      'Microfiber cloth or duster',
      'Surface-safe cleaner',
      'Glass cleaner or a clean damp cloth for the mirror',
      'Vacuum or broom',
      'Trash bag',
    ],
    tasks: [
      {
        id: 'bedroom-pick-up',
        title: 'Pick up clothes and clutter',
        instructions:
          'Put dirty clothes in the laundry basket and return misplaced items to their usual spots.',
        estimatedMinutes: 4,
      },
      {
        id: 'bedroom-change-bedding',
        title: 'Change the bedding',
        instructions: 'Remove used sheets and pillowcases, then make the bed with clean bedding.',
        estimatedMinutes: 5,
      },
      {
        id: 'bedroom-dust-high-surfaces',
        title: 'Dust high surfaces',
        instructions: 'Dust lamps, shelves, picture frames, and the headboard from top to bottom.',
        estimatedMinutes: 5,
      },
      {
        id: 'bedroom-wipe-furniture',
        title: 'Wipe bedroom furniture',
        instructions:
          'Wipe the nightstand, dresser, and frequently touched handles with a surface-safe cloth.',
        estimatedMinutes: 4,
      },
      {
        id: 'bedroom-clean-mirror',
        title: 'Clean the mirror',
        instructions:
          'Wipe the mirror with glass cleaner or a clean damp cloth, following the product directions.',
        estimatedMinutes: 3,
      },
      {
        id: 'bedroom-vacuum-floor',
        title: 'Vacuum or sweep the floor',
        instructions: 'Clean the open floor and reachable edges, moving light items as needed.',
        estimatedMinutes: 9,
      },
    ],
  },
  {
    id: 'bathroom',
    name: 'Bathroom',
    image: '/images/bathroom.svg',
    estimatedMinutes: 35,
    supplies: [
      'Disposable or reusable cleaning gloves',
      'Bathroom cleaner suitable for the surfaces',
      'Toilet bowl cleaner',
      'Toilet brush',
      'Microfiber cloths, including one reserved for the toilet',
      'Non-scratch scrub sponge or brush',
      'Glass cleaner or a clean damp cloth for the mirror',
      'Broom or vacuum',
      'Mop and floor cleaner suitable for the floor',
      'Trash bag',
    ],
    safetyNotes: [
      'Ventilate the room and follow product labels. Never mix bathroom cleaners or use the toilet cloth on other surfaces.',
    ],
    tasks: [
      {
        id: 'bathroom-clear-room',
        title: 'Clear the bathroom',
        instructions:
          'Remove used towels, empty the trash, and move personal items off the counter.',
        estimatedMinutes: 3,
      },
      {
        id: 'bathroom-apply-shower-cleaner',
        title: 'Apply shower or tub cleaner',
        instructions:
          'Apply a surface-appropriate cleaner and let it sit for the time stated on its label.',
        estimatedMinutes: 3,
      },
      {
        id: 'bathroom-scrub-shower',
        title: 'Scrub and rinse the shower or tub',
        instructions:
          'Scrub the walls, fixtures, and basin, then rinse if the product label directs you to.',
        estimatedMinutes: 8,
      },
      {
        id: 'bathroom-clean-mirror',
        title: 'Clean the mirror',
        instructions: 'Wipe the mirror with glass cleaner or a clean damp cloth.',
        estimatedMinutes: 3,
      },
      {
        id: 'bathroom-clean-sink',
        title: 'Clean the sink and counter',
        instructions:
          'Clean the basin, faucet, counter, and handles; rinse or dry as the product label directs.',
        estimatedMinutes: 5,
      },
      {
        id: 'bathroom-clean-toilet',
        title: 'Clean the toilet',
        instructions:
          'Clean the bowl with the toilet brush, then wipe the seat, lid, base, and handle with the toilet-only cloth.',
        estimatedMinutes: 8,
      },
      {
        id: 'bathroom-clean-floor',
        title: 'Clean the floor',
        instructions:
          'Sweep or vacuum hair and dust, then mop with a floor cleaner suitable for the surface.',
        estimatedMinutes: 5,
      },
    ],
  },
  {
    id: 'living',
    name: 'Living Room',
    image: '/images/living.svg',
    estimatedMinutes: 25,
    supplies: [
      'Microfiber cloth or duster',
      'Surface-safe cleaner',
      'Dry microfiber cloth for screens',
      'Vacuum with upholstery and floor attachments',
      'Lint roller, if needed',
      'Trash bag',
    ],
    tasks: [
      {
        id: 'living-pick-up',
        title: 'Put away clutter',
        instructions: 'Return items to their usual places and collect trash.',
        estimatedMinutes: 4,
      },
      {
        id: 'living-dust',
        title: 'Dust the room',
        instructions: 'Dust shelves, picture frames, lamps, and other surfaces from high to low.',
        estimatedMinutes: 5,
      },
      {
        id: 'living-wipe-surfaces',
        title: 'Wipe tables and touchpoints',
        instructions:
          'Wipe tables, the TV stand, and frequently touched handles with a suitable cleaner.',
        estimatedMinutes: 4,
      },
      {
        id: 'living-clean-electronics',
        title: 'Dust electronics',
        instructions:
          'Use a dry microfiber cloth on screens and electronics; do not spray cleaner directly on them.',
        estimatedMinutes: 3,
      },
      {
        id: 'living-clean-upholstery',
        title: 'Freshen cushions and upholstery',
        instructions:
          'Straighten cushions and vacuum upholstery or use a lint roller where needed.',
        estimatedMinutes: 4,
      },
      {
        id: 'living-clean-floor',
        title: 'Vacuum or sweep the floor',
        instructions: 'Clean the open floor and reachable areas under furniture.',
        estimatedMinutes: 5,
      },
    ],
  },
  {
    id: 'dining',
    name: 'Dining Room',
    image: '/images/dining.svg',
    estimatedMinutes: 20,
    supplies: [
      'Microfiber cloths',
      'Cleaner suitable for the table and chair materials',
      'Vacuum or broom',
      'Spot-cleaning product suitable for upholstery, if needed',
      'Trash bag',
    ],
    tasks: [
      {
        id: 'dining-clear-table',
        title: 'Clear the table',
        instructions: 'Remove dishes, food, and other items; take dishes to the kitchen.',
        estimatedMinutes: 3,
      },
      {
        id: 'dining-dust',
        title: 'Dust the dining area',
        instructions:
          'Dust the light fixture if reachable, sideboard, chair backs, and other surfaces.',
        estimatedMinutes: 4,
      },
      {
        id: 'dining-clean-table',
        title: 'Clean the table and chairs',
        instructions:
          'Wipe the tabletop and chair touchpoints with a cleaner suitable for their materials.',
        estimatedMinutes: 5,
      },
      {
        id: 'dining-spot-clean-seats',
        title: 'Spot-clean fabric seats if needed',
        instructions:
          'Check the care label first, then spot-clean small marks with an upholstery-safe product.',
        estimatedMinutes: 3,
      },
      {
        id: 'dining-remove-crumbs',
        title: 'Remove crumbs from seats',
        instructions: 'Brush or vacuum crumbs from chair seats and the area around the table.',
        estimatedMinutes: 2,
      },
      {
        id: 'dining-clean-floor',
        title: 'Clean the floor',
        instructions: 'Sweep or vacuum beneath the table and around the chairs.',
        estimatedMinutes: 3,
      },
    ],
  },
]
