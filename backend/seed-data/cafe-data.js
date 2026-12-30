const cafes = [
    {
        name: 'The Orangery',
        locations: ['Winchester', 'Hampshire'],
        description: 'The Orangery is a relaxed and sophisticated coffee, brunch and cocktail bar in the fashionable square right outside the Cathedral grounds.  Arguably its party piece is its rather stunning interior, decorated spaciously in a botanical theme, making this one of the nicest venues to sit in and socialise with friends.  For those seeking a hearty brunch in town, we\`d recommend their wonderfully presented poached egg and avocado on toast, complemented with a white hot chocolate!',
        website: 'https://www.thewinchesterorangery.com',
        image: 'the-orangery-cafe-no-border.jpeg',
        images: ['the-orangery-cafe-no-border.jpeg', 'the-orangery-cafe-slide-1.jpeg','the-orangery-cafe-slide-2.jpeg', 'the-orangery-cafe-slide-3.jpeg', 'the-orangery-cafe-slide-4.jpeg' ],
        borderImage: 'the-orangery-cafe.jpeg',
        address: '11 The Square, Winchester, SO23 9ES',
        lat: 51.0622118,
        lng: -1.3178322,
        menu: "https://www.thewinchesterorangery.com/classes-om",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Caracoli',
        locations: ['New Alresford','Hampshire'],
        description: 'Part of the Heidi family, Caracoli in Alresford is a charming café in the heart of the picturesque town of Alresford.  It is both a coffee shop and a food store, serving excellent coffee and tea, handmade cakes, savoury bakes and seasonal goodies, as well as specialist foods, local cheese, wine and cooking accessories.  Parking is available right outside on Broad Street for free (up to 2 hours) as well as a bus stop serving visitors from Alton and Winchester on Route 64.',
        website: 'https://www.caracoli.co.uk',
        image: 'caracoli-cafe-no-border.jpeg',
        images: ['caracoli-cafe-no-border.jpeg', 'caracoli-cafe-slide-2.jpeg', 'caracoli-cafe-slide-3.jpeg', 'caracoli-cafe-slide-4.jpeg'],
        borderImage: 'caracoli-cafe.jpeg',
        address: '15 Broad St, Alresford SO24 9AR',
        lat: 51.09106,
        lng: -1.16183,
        menu: null,
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Onsite Parking',
                url: 'onsite-parking.jpeg',
            },
        ],
        reviews: []
    },
    {
        name: 'Josie\'s',
        locations: ['Winchester', 'Hampshire'],
        description: 'Josie\'s is a family-run cafe in the heart of Winchester. The cafe is open seven days a week and serves a range of delicious food and drinks. Josie\'s is the perfect place to relax and enjoy a coffee or a light lunch. The cafe is also available for private hire and is the perfect venue for a special occasion.',
        website: 'https://www.josieswinecoffee.com',
        image: 'josies-cafe-no-border.jpeg',
        images: ['josies-cafe-no-border.jpeg'],
        borderImage: 'josies-cafe.jpeg',
        address: '28 Jewry St, Winchester SO23 8SA',
        lat: 51.065576,
        lng: -1.315485,
        menu: "https://static1.squarespace.com/static/602bde07aee616468ad8cdba/t/64bf9545ed0f3d7b89aaace3/1690277190195/Josies+Menu+2023+SS.pdf",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Hoxton Bakehouse',
        locations: ['Winchester','Hampshire'],
        description: 'Hoxton Bakehouse is a family-run cafe in the heart of Winchester. The cafe is open seven days a week and serves a range of delicious food and drinks. Hoxton Bakehouse is the perfect place to relax and enjoy a coffee or a light lunch. The cafe is also available for private hire and is the perfect venue for a special occasion.',
        website: 'https://www.hoxtonbakehouse.com',
        image: 'hoxton-bakehouse-no-border.jpeg',
        images: ['hoxton-bakehouse-no-border.jpeg'],
        borderImage: 'hoxton-bakehouse.jpeg',
        address: '40 Jewry St, Winchester SO23 8RY',
        lat: 51.06404,
        lng: -1.31587,
        menu: null,
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'The Yard',
        locations: ['Alresford','Candover Valley', 'Chilton Candover', 'Hampshire'],
        description: 'The Yard is a charming rural café and event space located in the Candover Valley.  Based in the beautiful rural setting of a working farm, the café, purpose-built from an old barn, is the perfect venue for enjoying quality coffee and food in the Hampshire countryside.  Be weary that the locations is inaccessible by public transport.  For those with transport, there is ample parking on the premises which is driveable from Basingstoke, Alresford or Winchester.',
        website: 'https://www.theyardhampshire.co.uk',
        image: 'the-yard-cafe-no-border.jpeg',
        images: ['the-yard-cafe-no-border.jpeg'],
        borderImage: 'the-yard-cafe.jpeg',
        address: 'Chilton Manor Farm, Chilton Candover, Alresford, SO24 9TX',
        lat: 51.15907,
        lng: -1.15516,
        menu: "https://static1.squarespace.com/static/5f7b21f0f1a242288e315e1d/t/66c88fd761b1a43f29e1b085/1724420056219/Yard+Menu+10.05.24.+non+alcohol++%281%29.pdf",
        icons: [
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Onsite Parking',
                url: 'onsite-parking.jpeg',
            },
            {
                type: 'Takes Bookings (6+)',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Kavi Coffee',
        locations: ['Winchester', 'Hampshire'],
        description: 'Kavi is a brand new concept café in central Winchester that opened its doors in May 2024.   The modern, spacious interior is stylish and sophisticated; flamingos can even be found on the lavatory walls.  For those seeking a classy café dining experience, Kavi could be the answer.  Of particular note is the consistency and quality of the coffee served, making this venue a favourite and one to rival only the very best in town.',
        website: "https://www.kavicoffee.com",
        image: 'kavi-no-border.jpeg',
        images: ['kavi-no-border.jpeg'],
        borderImage: 'kavi.jpeg',
        address: '12 Jewry St, Winchester SO23 8RZ',
        lat: 51.064408,
        lng: -1.31612,
        menu: null,
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'The South Downs Social',
        locations: ['Winchester','Hampshire'],
        description: 'Described as Winchester\'s most sociable café, Southdown Social is a popular, easy-going café in the heart of the city.  Whether arriving on two wheels or two feet, the venue is perfect for those seeking a freshly cooked breakfast or locally roasted coffee from the reputable Winchester Coffee Roasters.  Extra seating is available upstairs in the art studio and outside if the weather\'s nice, making this café one of Winchester\'s \`best people watching\` spots.',
        website: 'https://www.southdownssocial.com',
        image: 'south-downs-social-cafe-no-border.jpeg',
        images: ['south-downs-social-cafe-no-border.jpeg'],
        borderImage: 'south-downs-social-cafe.jpeg',
        address: '3-4, Kings Walk, Middle Brook St, Winchester SO23 8AF',
        lat: 51.06253,
        lng: -1.31176,
        menu: "https://www.southdownssocial.com/menu",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'The Refectory',
        locations: ['Winchester','Hampshire'],
        description: 'The light and airy Refectory offers a fully stocked licensed bar, plenty of space for dancing, a pretty walled garden and amazing cathedral views.  Located in the heart of Winchester and adjacent to the Cathedral itself, the venue is the perfect food or coffee stop for those exploring the historic city.   Why not enjoy a stroll around the old town or Cathedral grounds before or after your visit?',
        website: 'https://www.winchester-cathedral.org.uk/welcome/cafe/',
        image: 'the-refectory-cafe-no-border.jpeg',
        images: ['the-refectory-cafe-no-border.jpeg'],
        borderImage: 'the-refectory-cafe.jpeg',
        address: 'Great Minster St, Winchester SO23 9HE',
        lat: 51.06097,
        lng: -1.31527,
        menu: "https://winchestercathedral.events/wp-content/uploads/2024/01/Cafe-Menu-January-2024.pdf",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Heidi',
        locations: ['Haslemere','Surrey'],
        description: 'Heidi is a family-run cafe in the heart of Haslemere. The cafe is open seven days a week and serves a range of delicious food and drinks. Heidi is the perfect place to relax and enjoy a coffee or a light lunch. The cafe is also available for private hire and is the perfect venue for a special occasion.',
        website: 'https://www.heidibakery.co.uk/locationss/heidi-haslemere/',
        image: 'heidi.jpg',
        images: ['heidi.jpg'],
        borderImage: '/',
        address: '27 High St, Haslemere GU27 2HG',
        lat: 51.08834,
        lng: -0.70925,
        menu: null,
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Onsite Parking',
                url: 'onsite-parking.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'The Handlebar Cafe',
        locations: ['Winchester','Hampshire'],
        description: 'Cadence at the Handlebar Café is a quirky, cycle-themed café nestled in the St Catherines Hill area of Winchester.  Conveniently located for cyclists and walkers, the café serves coffee, pastries and ice cream, and landmarks a useful start or finish point for those exploring Winchester’s countryside, either upwards to St Catherines Hill or along the riverbank towards St Cross and Winchester. ',
        website: 'https://www.handlebar.cafe',
        image: 'handle-bar-cafe-no-border.jpeg',
        images: ['handle-bar-cafe-no-border.jpeg'],
        borderImage: 'handle-bar-cafe.jpeg',
        address: 'Garnier Road Car Park, Winchester SO23 9PA',
        lat: 51.04940,
        lng: -1.31124,
        menu: null,
        icons: [
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Onsite Parking',
                url: 'onsite-parking.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Edison\'s Coffee and Wine',
        locations: ['Southampton','Hampshire'],
        description: 'Located near the High Street and within the Old Town in Southampton, Edison\'s offer freshly baked goods from a local supplier and a quality in coffee that\'s not always easy to come by in the chain-dominated city centre. Its high ceilings and bright interior create a spacious and versatile environment perfect for socialising over a coffee or small lunch. The locations is perfect for visiting the Old Town or West Quay shopping centre.',
        website: 'https://edisons.life/',
        image: 'edisons.jpeg',
        images: ['edisons.jpeg', 'edisons-slide-1.jpeg', 'edisons-slide-2.jpeg', 'edisons-slide-3.jpeg', 'edisons-slide-4.jpeg'],
        borderImage: 'edisons.jpeg',
        address: '126 High St, Southampton SO14 2AA',
        lat: 50.89943,
        lng: -1.40396,
        menu: "https://edisons.life/wp-content/uploads/2024/10/Edisons-Food-2024.pdf",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Coffee Diem',
        locations: ['Farnham','Surrey'],
        description: 'Found in one of Farnham\'s most popular shopping streets, Coffee Diem is an Italian-themed coffee and lunch bar serving a wide selection of coffees, teas, shakes, soups, panini sandwiches, and homemade Italian pizza. During the warmer months ample seating is available outside, providing an alfresco dining experience for those who enjoy the hustle and bustle of a picturesque market town. Nearby attractions to consider afterwards include Farnham Castle and Frensham Great Pond, situated just south of the Surrey town.',
        website: 'https://coffeediemfarnham.co.uk/',
        image: 'coffee-diem-no-border.jpeg',
        images: ['coffee-diem-no-border.jpeg'],
        borderImage: 'coffee-diem.jpeg',
        address: 'Unit 9, 24 Lion and Lamb Yard, Farnham GU9 7LL',
        lat: 51.21482,
        lng: -0.80134,
        menu: "https://coffeediemfarnham.co.uk/menu/",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Hemingways',
        locations: ['Haslemere','Surrey'],
        website: 'https://hemingwaysofhaslemere.com/',
        description: 'Located in the heart of Haslemere, Hemingways is a quirky coffee shop perfect for those looking for a breakfast or brunch treat. An extensive menu is available offering breakfast, lunch, snacks and afternoon tea. The venue is a very short and scenic drive for those visiting the Devil\'s Punchbowl; why not start the morning here?',
        image: 'hemingways-no-border.jpeg',
        images: ['hemingways-no-border.jpeg'],
        borderImage: 'hemingways.jpeg',
        address: '48 High St, Haslemere GU27 2LA',
        lat: 51.08875,
        lng: -0.70867,
        menu: "https://hemingwaysofhaslemere.com/2-uncategorised/3-menu",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Harris and Hoole',
        locations: ['Farnham','Surrey'],
        website: 'https://www.harrisandhoole.co.uk/shop/farnham',
        description: 'Positioned on the corner of Farnham\'s charming Lion & Lamb Yard, this Harris & Hoole establishment is a spacious, two-storey café serving high quality, well-presented coffee and snacks. The venue boasts four choices for seating; downstairs, outside, upstairs, and on the terrace balcony. We\'d particularly recommend this café as a good spot for a date, or somewhere to recharge after a stroll around the nearby Frensham Great Pond.',
        image: 'harris-hoole-no-border.jpeg',
        images: ['harris-hoole-no-border.jpeg'],
        borderImage: 'harris-hoole.jpeg',
        address: '113B West St, Lion and Lamb Yard, Farnham GU9 7HH',
        lat: 51.21444,
        lng: -0.80080,
        menu: "https://www.harrisandhoole.co.uk/menu/coffee",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Wild and Green Kitchen',
        locations: ['Cranleigh','Surrey'],
        website: 'https://wildandgreenkitchen.co.uk/',
        description: 'Wild & Green Kitchen is an independent, artisan café serving high quality coffee and natural food. The venue is positioned with a wonderful view of Cranleigh High Street and is well worth a visit for those visiting the quaint Surrey village. During the summer season, we\'d recommend a takeaway from this venue and walking a few minutes to the Common, where cricket can sometimes be watched in peaceful surroundings.',
        image: 'wild-green-kitchen-no-border.jpeg',
        images: ["wild-green-kitchen-no-border.jpeg"],
        borderImage: 'wild-green-kitchen.jpeg',
        address: '180 High St, The Common, Cranleigh GU6 8RG',
        lat: 51.14200,
        lng: -0.49286,
        menu: null,
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Lilly\'s Tea and Coffee House',
        locations: ['Wickham','Hampshire'],
        website: 'https://livelifelovecake.com/lillys-tea-coffee-house-wickham-hampshire/',
        description: 'Lilly\'s is a charming café located in the heart of Wickham on the corner of The Square. Its mismatched furniture, unusual ornaments and traditional crockery give the venue a homely feel akin to being at Granny’s. The popular venue offers a variety of savoury snacks and sandwiches as well as a modest selection of hot lunches, making it the perfect excuse to venture out to the very attractive village of Wickham.',
        image: 'lillys-no-border.jpeg',
        images: ['lillys-no-border.jpeg'],
        borderImage: 'lillys.jpeg',
        address: 'The Square, Wickham, Fareham PO17 5JT',
        lat: 50.90026,
        lng: -1.18712,
        menu: null,
        icons: [
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Onsite Parking',
                url: 'onsite-parking.jpeg',
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'The Bumblebee Cafe',
        locations: ['Rowland\'s Castle','Havant', 'Hampshire'],
        website: 'https://www.thebumblebeecafe.co.uk/',
        description: 'The Bumblebee Café is a traditional village cafe, nestled right next to the village green of Rowlands Castle. In the heart of the picturesque village, its décor is bright and perfect for enjoying a quintessentially English lunch or afternoon tea. Although the village is somewhat remote, the café is located very close to its railway station; a small stop on the London to Portsmouth main line. Why not break up the journey and pay a visit to this hidden gem?',
        image: 'bumblebee-cafe-no-border.jpeg',
        images: ['bumblebee-cafe-no-border.jpeg'],
        borderImage: 'bumblebee-cafe.jpeg',
        address: '2 The Green, Rowland\s Castle PO9 6BN',
        lat: 50.89115,
        lng: -0.95829,
        menu: "https://www.thebumblebeecafe.co.uk/menu",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            },
        ],
        reviews: []
    },
    {
        name: 'The Pavilion Tea Room',
        locations: ['Rowland\'s Castle','Havant', 'Hampshire'],
        website: 'https://www.paviliontearoom.co.uk/',
        description: 'Hidden within 1800 acres of ancient woodland on the Hampshire and West Sussex border, Stansted Park, with its stunning stately home and forest, is a wonderful setting for family and friends to gather. In the heart of The Walled Garden is a beautifully restored Victorian glass house, which now houses The Pavilion Tearoom. General bookings are not accepted but to enjoy the venue\'s esteemed afternoon tea (after 3:30pm), customers are required to book slots.',
        image: 'pavilion-tea-room-no-border.jpeg',
        images: ['pavilion-tea-room-no-border.jpeg'],
        borderImage: 'pavilion-tea-room.jpeg',
        address: 'Stansted House, Rowlands Castle, Rowland\s Castle PO9 6DU',
        lat: 50.88737,
        lng: -0.91899,
        menu: "https://www.paviliontearoom.co.uk/menus/",
        icons: [
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            },
            {
                type: 'Onsite Parking',
                url: 'onsite-parking.jpeg',
            },
        ],
        reviews: []
    },
    {
        name: 'No. 60 Coffee and Wine Bar',
        locations: ['Bishop\'s Waltham','Hampshire'],
        website: '',
        description: 'This intriguing coffee and wine bar is a family run, lively shop offering a continental feel, serving light breakfast, lunch and evening snacks. A wide selection of drinks are available including local artisan coffee, speciality teas and a good selection of wines and beers. The venue marks a perfect spot for those visiting or passing through the quiet Hampshire town.',
        image: 'no-60-no-border.jpeg',
        images: ['no-60-no-border.jpeg'],
        borderImage: 'no-60.jpeg',
        address: '60 High St, Bishop/s Waltham, Southampton SO32 1AB',
        lat: 50.95482,
        lng: -1.21220,
        menu: null,
        icons: [
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Baffled Coffee',
        locations: ['Portsmouth','Hampshire'],
        website: 'https://baffledcoffee.com/',
        description: 'Feeling baffled on the beachfront? This buzzing venue is the perfect hang-out for anyone seeking delicious homemade food and speciality coffee in the Portsmouth and Southsea area. Its relatively small interior give this well-reviewed place a cosy vibe, making it the perfect escape on a rainy day to socialise or cuddle up with a book. Nearby attractions include Portsmouth Historic Dockyard, the Spinnaker Tower and Gunwharf Quays outlet shopping centre. ',
        image: 'baffled-coffee-no-border.jpg',
        images: ['baffled-coffee-no-border.jpg'],
        borderImage: 'baffled-coffee.jpg',
        address: '77 Fawcett Rd, Southsea, Portsmouth, Southsea PO4 0DB',
        lat: 50.79387,
        lng: -1.07625,
        menu: "https://baffledcoffee.com/files/Baffled%20Menu.pdf",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Bisque Coffee',
        locations: ['Southampton','Hampshire'],
        website: 'http://bisquecoffee.co.uk/',
        description: 'Bisque is an independent coffee shop nestled in Old Town Southampton, with a focus on creating a productive workspace. A variety of workspaces are organised within the venue including communal tables, individual desks and soft lounge-style seating areas for relaxed brainstorming sessions. Beyond coffee, a delightful selection of pastries, sandwiches and sweet treats are also available. For those visiting Southampton for work purposes, we highly recommend paying this venue a visit.',
        image: 'bisque-coffee-no-border.jpg',
        images: ['bisque-coffee-no-border.jpg'],
        borderImage: 'bisque-coffee.jpg',
        address: 'Unit 2, 117 High St, Southampton SO14 2AA',
        lat: 50.89839,
        lng: -1.40409,
        menu: null,
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: [],
    },
    {
        name: 'Fego Restaurant Cobham',
        locations: ['Cobham','Surrey'],
        website: 'https://hellofego.com/',
        description: 'Fego is the ultimate neighbourhood café serving artisan coffee and cakes, plus imaginative breakfast and lunch offerings. From breakfast classics to fabulous lunch food, Fego balances the fresh and healthy approach with indulgence, making it the perfect feel-good setting for a social catch-up. For anyone living in or visiting Cobham, we’d highly recommend this venue.',
        image: 'fego-restaurant-cobham-no-border.jpg',
        images: ['fego-restaurant-cobham-no-border.jpg'],
        borderImage: 'fego-restaurant-cobham.jpg',
        address: '14 Anyards Rd, Cobham KT11 2JZ',
        lat: 51.32963,
        lng: -0.41062,
        menu: "https://hellofego.com/fego-menu/",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            },
        ],
        reviews: []
    },
    {
        name: 'Hummings',
        locations: ['Esher','Surrey'],
        website: 'https://www.hummings.co.uk/',
        description: 'Located in the heart of Esher, Hummings is a café by day and a bar by night. With its contemporary design, intimate open-air terrace and relaxed, upbeat atmosphere, the place has become a destination-venue, attracting both locals and visitors alike. Why not pay a visit to discover their stunning selection of healthy brunch and lunch choices, smoothies, coffees and cakes? While walk-ins are welcome, we recommend booking at weekends for brunch and lunch in order to secure a table, owing to the popularity of the place!',
        image: 'hummings-no-border.jpg',
        images: ['hummings-no-border.jpg'],
        borderImage: 'hummings.jpg',
        address: '51 High St, Esher KT10 9RQ',
        lat: 51.36988,
        lng: -0.36461,
        menu: "https://www.hummings.co.uk/cafe/menus/",
        icons: [
            {
                type: 'Accessible by Public Transport',
                url: 'accessible-by-transport.jpeg'
            },
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Pinnock\'s Coffee House',
        locations: ['Ripley','Woking','Guildford','Surrey'],
        website: 'https://pinnocks.coffee/',
        description: 'Located centrally in the pretty Surrey village of Ripley, Pinnock’s is a truly independent business. Its emphasis is on freshly made quality home cooked food and cakes, sourcing these only from county-local suppliers. With eight different beans to choose from, their coffee is also roasted locally using the drip-method, or for those less fanatical about coffee, a selection of 16 loose leaf teas are available, hand blended by local tea artisans Bergamia in Dorking. Whether looking for a light lunch or a place to relax and socialise over a brew, you’re sure to be delighted by this venue!',
        image: 'pinnocks-coffee-house-no-border.jpg',
        images: ['pinnocks-coffee-house-no-border.jpg'],
        borderImage: 'pinnocks-coffee-house.jpg',
        address: 'Pinnocks, High St, Ripley, Woking GU23 6AF',
        lat: 51.29992,
        lng: -0.49319,
        menu: "https://pinnocks.coffee/food/",
        icons: [
            {
                type: 'Dog Friendly',
                url: 'dog-friendly.jpeg',
            },
            {
                type: 'Hot Food Available',
                url: 'hot-food.jpeg',
            },
            {
                type: 'Takes Bookings',
                url: 'bookings.jpeg',
            }
        ],
        reviews: []
    },
    {
        name: 'Natter Cafe',
        locations: ['Farncombe','Godalming', 'Surrey'],
        website: "https://nattercafe.co.uk/",
        description: "Natter Cafe, in the heart of Farncombe, is dedicated to providing a lovely environment for local people and business, to come and enjoy top quality coffee, food and service.   Customers gather around tables everyday for a good natter - which sometimes we feel in this day in age is a thing of the past.  Their lovely secluded garden room is open daily all year round (with infra-red heaters, throws and hot water bottles) for you to enjoy.  Why not pay a visit and have a natter?",
        image: "natter-cafe-no-border.jpg",
        images: ["natter-cafe-no-border.jpg"],
        borderImage: "natter-cafe.jpg",
        address: "67 St John's St, Farncombe, Godalming GU7 3EH",
        lat: 51.19589,
        lng: -0.60428,
        menu: "https://nattercafe.co.uk/wp-content/uploads/2023/09/NATTER-CAFE-MENUS.pdf",
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg"
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "The Courtyard Cafe",
        locations: ["Hartley Wintney",'Hook', 'Hampshire'],
        website: "https://www.cafecourtyard.com/",
        description: "Located on the edge of both the picturesque Cricket Green and Hartley Wintney High Street, The Courtyard is an independent family-friendly restaurant serving the local community and businesses.  They serve fresh, delicious, quality food, with everything made daily in the kitchens and only using the finest locally sourced ingredients.",
        image: "the-courtyard-cafe-no-border.jpg",
        images: ["the-courtyard-cafe-no-border.jpg"],
        borderImage: "the-courtyard-cafe.jpg",
        address: "63 High St, Hartley Wintney, Hook RG27 8NY",
        lat: 51.30612,
        lng: -0.89987,
        menu: "https://www.cafecourtyard.com/food-drink/",
        icons: [
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Onsite Parking",
                url: "onsite-parking.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Heartwork Coffee Bar",
        locations: ["Holmbury Saint Mary",'Dorking'],
        website: "https://www.heartworkcoffee.co.uk/",
        description: "Based in the beautiful grounds of a Bed and Breakfast, the Heartwork Coffee Bar is a unique rustic coffee shop creating and selling its own high quality blend of coffee. The venue can be found tucked away in the heart of the Surrey Hills, centrally located between the three hills; Leith, Pitch and Holmbury, making this the perfect choice for those visiting these idyllic Surrey beauty spots. Why not start or finish a nice day out here?",
        image: "heartwork-coffee-bar.jpg",
        images: ["heartwork-coffee-bar.jpg"],
        borderImage: "",
        address: "Bulmer Farm, Holmbury St Mary, Dorking RH5 6LG",
        lat: 51.18453,
        lng: -0.40753,
        menu: "https://www.heartworkcoffee.co.uk/pages/our-menu",
        icons: [
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Onsite Parking",
                url: "onsite-parking.jpeg",
            },
        ],
        reviews: []
    },
    {
        name: "Melleford",
        locations: ["Milford on Sea", 'Lymington'],
        website: "https://www.melleford.com/",
        description: "Melleford is a beautiful restaurant with a lovely view of Milford on Sea village green. Serving a selection of breakfasts, starters, lunch and dessert dishes, all prepared on site, the venue is the obvious choice for those looking for a stylish yet inexpensive dining experience in the coastal village. We’d particularly recommend dining here for breakfast before taking a relaxing walk along the beach front, which is sandy at mid-low tide.",
        image: "melleford.jpg",
        images: ["melleford.jpg"],
        borderImage: "",
        address: "60 High St, Milford on Sea, Lymington SO41 0QD",
        lat: 50.72542,
        lng: -1.58908,
        menu: "https://www.melleford.com/_files/ugd/c07335_f36eaac81e0e46e6b054ee560f11f399.pdf",
        icons: [
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            }
           
        ],
        reviews: []
    },
    {
        name: "The Larder",
        locations: ['Lymington'],
        website: "https://thelarder-lymington.co.uk/",
        description: "Nestled in the heart of this very British coastal town, The Larder is a lively cafe under exciting new ownership and with large covered, heated, outside dining area; coffee, tea, breakfast and lunch are brilliantly served and the venue now hosts Tapas evenings on Thursdays and Fridays. For those not necessarily looking for a pub or restaurant meal, this venue offers the perfect in between with a laid-back, friendly vibe.",
        image: "larder-cafe.jpg",
        images: ["larder-cafe.jpg"],
        borderImage: "",
        address: "12, Earley Court, Lymington SO41 9EP",
        lat: 50.75918,
        lng: -1.53969,
        menu: "https://thelarder-lymington.co.uk/storage/pdf/aLAmZqsayNBm5ZyUgtAeVAoDUgU1ULsn0xxZRJMh.pdf",
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg"
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            }
           
        ],
        reviews: []
    },
    {
        name: "Muse",
        locations: ['Southampton'],
        website: "https://www.musecoffeeco.co.uk/portswood/",
        description: "Muse of Southampton is unapologetically vocal when it comes to promoting welcomeness, tolerance and gender equality in what is sometimes an unforgiving world.  If you’re looking for a coffee fix on the urban streets of Southampton, Muse could just be your cup of tea, with cafes available in the Portswood, Shirley and London Road areas.  Aside from the common pink theme, each is designed with a quirky, unique interior, and customers have a choice of window seats, high seats, sofa-style seats, church pews, or some limited outdoor seating for those who enjoy watching the urban hustle and bustle in Southampton. The stores can also be fairly quiet, peaceful places, particularly in the afternoons, for those looking to work or read.",
        image: "muse.jpeg",
        images: ["muse.jpeg", "muse-slide-1.jpeg"],
        borderImage: "",
        address: "14, The Broadway, Portswood Rd, Portswood, Southampton SO17 2WE",
        lat: 50.92574,
        lng: -1.39259,
        menu: "https://www.musecoffeeco.co.uk/portswood/menu/collection.html",
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg"
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
           
        ],
        reviews: []
    },
    {
        name: "Roost",
        locations: ['Godalming'],
        website: "https://findyourroost.co.uk/",
        description: "Roost is a fine, health-loving café based on the main street in the charming Surrey town of Godalming.  For those who enjoy fresh, wholesome food and good coffee, the café makes the perfect venue for a social catch-up in nice surroundings – where the environment is rustic and cosy, but enough space is provided between seating areas for social privacy.  Window seats, cosy corners and a small outside seating area at the rear can be found.  The venue is also situated right outside the town’s main bus stops, ideal for those arriving by public transport and hoping to have a drink or two afterwards, or those with mobility restrictions.",
        image: "roost.jpeg",
        images: ["roost.jpeg"],
        borderImage: "",
        address: "3 Wharf St, Godalming GU7 1NN",
        lat: 51.18577,
        lng: -0.61022,
        menu: "https://goodeats.io/Roostgodalming",
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg"
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            }
           
        ],
        reviews: []
    },

    {
        name: "Forte Kitchen",
        locations: ["Winchester", "Hampshire"],
        website: "https://www.fortekitchen.co.uk/",
        description: "Forte Kitchen is a multi award-winning, independently run brunch spot on Parchment Street in the centre of Winchester. Everything is cooked fresh to order from quality local ingredients, and the relaxed, friendly atmosphere makes it a favourite for a weekend catch-up. Highlights include a hearty full English, sweetcorn fritters and scones with clotted cream and homemade jam, all paired with artisanal coffee. Being a short walk from the High Street and the train station, it is easy to reach on foot or by public transport.",
        image: "forte-kitchen.jpeg",
        images: ["forte-kitchen.jpeg","forte-kitchen-2.jpeg" ],
        borderImage: "",
        address: "78 Parchment St, Winchester SO23 8AT",
        lat: 51.063437,
        lng: -1.313821,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Dish Deli and Kitchen",
        locations: ["Romsey", "Hampshire"],
        website: "https://www.dishdelikitchen.co.uk/",
        description: "Dish is a much-loved independent deli and kitchen that has been serving the market town of Romsey since 2011. Open for breakfast, brunch, lunch and afternoon tea, it pairs freshly ground espresso with a counter of homemade salads, hummus and mackerel pâté made daily in the kitchen. The deli shelves are stocked with Hampshire produce, artisan bread and cheeses, as well as Dish's own label jams and chutneys – ideal for picking up a treat on the way out. Romsey Abbey and the town's bus stops are just around the corner.",
        image: "dish-deli-kitchen.jpeg",
        images: ["dish-deli-kitchen.jpeg", "dish-deli-kitchen-2.jpeg", "dish-deli-kitchen-3.jpeg" ],
        borderImage: "",
        address: "16 Latimer St, Romsey SO51 8DG",
        lat: 50.989537,
        lng: -1.497953,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Cork & Bean",
        locations: ["Romsey", "Hampshire"],
        website: "https://visitromsey.org/eat/cork-&-bean",
        description: "Cork & Bean is an independent café and self-service wine bar tucked away on Latimer Walk in the centre of Romsey. By day it serves artisan coffee and an eclectic all-day menu built around local suppliers, including Chalkstream Farm and the award-winning 108 Bakery. By evening (Tuesday to Saturday) it turns into a relaxed spot for local ales, ciders, gins and wine. It is a great pick for those who like a brunch that can easily drift into an afternoon drink.",
        image: "cork-and-bean.jpeg",
        images: ["cork-and-bean.jpeg", "cork-and-bean-2.jpeg"],
        borderImage: "",
        address: "2 Latimer Walk, Romsey SO51 8LA",
        lat: 50.989725,
        lng: -1.497552,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Kimbridge Barn",
        locations: ["Romsey", "Kimbridge", "Hampshire"],
        website: "https://www.idealcollection.co.uk/venues/kimbridge-barn/",
        description: "Kimbridge Barn is a converted riverside barn sitting right on the banks of the River Test, just outside Romsey. The café serves breakfast, brunch, lunch and afternoon tea from a seasonal, locally sourced menu, with warm scones and clotted cream a firm favourite. Large windows, outdoor seating overlooking the water and a welcoming attitude to dogs and children make it a perfect stop after a walk along the Test Way. The venue is best reached by car, and there is plenty of parking on site.",
        image: "kimbridge-barn.jpeg",
        images: ["kimbridge-barn.jpeg"],
        borderImage: "",
        address: "Kimbridge Lane, Kimbridge, Romsey SO51 0LE",
        lat: 51.028632,
        lng: -1.53144,
        menu: null,
        icons: [
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            },
            {
                type: "Onsite Parking",
                url: "onsite-parking.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Southsea Coffee Co",
        locations: ["Southsea", "Portsmouth", "Hampshire"],
        website: "https://www.southseacoffee.co.uk/",
        description: "Southsea Coffee Co is an independent, family-run neighbourhood café that has been serving speciality coffee and feel-good food on Osborne Road since 2013. Breakfast ranges from Nordic spiced porridge to crumpets with honeycomb butter, and the counter is piled high with cakes – including its own range of raw vegan bakes. Be sure to arrive early for the famous Southsea bun, which regularly sells out. The café is a few minutes' walk from the seafront and well served by local buses.",
        image: "southsea-coffee-co.jpeg",
        images: ["southsea-coffee-co.jpeg", "southsea-coffee-co-2.jpeg", "southsea-coffee-co-3.jpeg"],
        borderImage: "",
        address: "63 Osborne Rd, Southsea, Portsmouth PO5 3LS",
        lat: 50.785135,
        lng: -1.090547,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Farm Kitchen",
        locations: ["Southsea", "Portsmouth", "Hampshire"],
        website: "https://visitportsmouth.co.uk/food-and-drink/farm-kitchen-p2374661",
        description: "Farm Kitchen is a family-run café on Palmerston Road that has become one of Southsea's best-loved brunch spots since opening in 2017. Its menu blends Middle Eastern and Mediterranean flavours – the Mediterranean Breakfast is the star of the show – with plenty of vegan, vegetarian and gluten-free options. Open from breakfast until late, it has expanded into an evening restaurant with a wine list featuring bottles from Greece, Turkey and Armenia. It sits in the heart of Southsea's shopping area, with buses stopping nearby.",
        image: "farm-kitchen-southsea.jpeg",
        images: ["farm-kitchen-southsea-2.jpeg"],
        borderImage: "",
        address: "67 Palmerston Rd, Southsea, Portsmouth PO5 3PP",
        lat: 50.7844,
        lng: -1.088603,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Dill",
        locations: ["Alton", "Hampshire"],
        website: "https://www.dillalton.co.uk/",
        description: "Dill is an independent café and deli set in a beautiful listed building on Alton's historic market square, and has been dubbed the town's 'hidden gem' since it opened in 2022. The seasonal menu changes regularly and showcases local produce, from a full English (which can be made vegan) to pancakes, salads and Tex-Mex inspired dishes, all complemented by excellent coffee and handmade cakes. Dill also hosts popular monthly supper clubs and Friday-night street food takeovers. Alton train station is a ten-minute walk away.",
        image: "dill-alton.jpeg",
        images: ["dill-alton.jpeg", "dill-alton-2.jpeg","dill-alton-3.jpeg" ],
        borderImage: "",
        address: "8 Cross and Pillory Ln, Alton GU34 1HL",
        lat: 51.147965,
        lng: -0.977381,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Madeleine's Kitchen",
        locations: ["Petersfield", "Hampshire"],
        website: "https://www.madeleineskitchen.co.uk/",
        description: "Madeleine's Kitchen is an independent deli and coffee shop on Lavant Street, the road linking Petersfield station with the town centre. It is known locally for great coffee, an irresistible display of homemade cakes and a well-stocked deli counter that makes for an easy lunch or a relaxed brunch. Its location just a couple of minutes from the train station makes it an ideal first stop for visitors exploring the market town or heading up onto the South Downs.",
        image: "madeleines-kitchen.jpeg",
        images: ["madeleines-kitchen.jpeg", "madeleines-kitchen-2.jpeg"],
        borderImage: "",
        address: "18a Lavant St, Petersfield GU32 3EW",
        lat: 51.00548,
        lng: -0.939409,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "The Woods Bikes & Brews",
        locations: ["Lyndhurst", "New Forest", "Hampshire"],
        website: "https://thewoodscyclery.co.uk/",
        description: "The Woods Bikes & Brews is a quirky café housed inside The Woods Cyclery on Lyndhurst High Street, right in the heart of the New Forest. Popular with cyclists and walkers alike, it serves quality brews, freshly baked buns, brownies, pies, vegan sausage rolls and deli sandwiches. There are bike stands outside with free locks to borrow, bike hire for those wanting to explore, and a social ride leaving from the café every Sunday morning. Dogs are very welcome, and there is free parking at the Bolton's Bench car park 300 yards away.",
        image: "woods-bikes-and-brews.jpeg",
        images: ["woods-bikes-and-brews.jpeg", "woods-bikes-and-brews-2.jpeg", "woods-bikes-and-brews-3.jpeg", "woods-bikes-and-brews-4.jpeg"],
        borderImage: "",
        address: "54A High St, Lyndhurst SO43 7BG",
        lat: 50.87233,
        lng: -1.575064,
        menu: "https://thewoodscyclery.co.uk/cafe",
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "The Dabbling Duck",
        locations: ["Shere", "Guildford", "Surrey"],
        website: "https://www.thedabblingduck.uk.com/",
        description: "The Dabbling Duck is a charming café restaurant in the picture-postcard village of Shere, in the heart of the Surrey Hills. With snug indoor seating, garden tables and – if you are lucky – views of ducks dabbling in the Tillingbourne from the window seats, it is the perfect place for a weekend brunch before a countryside walk. It is famous for its bakes and comfort food and was named best tea and coffee shop at the Surrey Life Food & Drink Awards three years running. Dogs are welcome.",
        image: "dabbling-duck.jpeg",
        images: ["dabbling-duck.jpeg", "dabbling-duck-2.jpeg"],
        borderImage: "",
        address: "Middle St, Shere, Guildford GU5 9HF",
        lat: 51.219963,
        lng: -0.464463,
        menu: null,
        icons: [
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Canopy Coffee",
        locations: ["Guildford", "Surrey"],
        website: "https://canopycoffee.co.uk/",
        description: "Canopy Coffee is one of Guildford's speciality coffee pioneers, an independent coffee house on Haydon Place just a few minutes' walk from the High Street. Founded by owner Jonathon, it serves beans from Skylark Coffee alongside a small but excellent menu of brunch dishes, toasties and cakes. The relaxed, light-filled space is a calm escape from the busy town centre and a favourite with locals working remotely or catching up with friends. Guildford and London Road stations are both within walking distance.",
        image: "canopy-coffee.jpeg",
        images: ["canopy-coffee.jpeg", "canopy-coffee-2.jpeg", "canopy-coffee-3.jpeg", "canopy-coffee-4.jpeg"],
        borderImage: "",
        address: "62 Haydon Pl, Guildford GU1 4NE",
        lat: 51.238523,
        lng: -0.573251,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Chalk Hills Bakery",
        locations: ["Reigate", "Surrey"],
        website: "https://chalkhillsbakery.com/",
        description: "Chalk Hills Bakery is a family-run artisan bakery and coffee shop on Bell Street in Reigate, founded by Chris and Rosie Robinson in 2010. It is renowned for its sourdough loaves, focaccias and pastries – lemon tarts, cheese twists and vanilla crescents all come highly recommended – best enjoyed with a flat white at one of the café tables. It is a short walk from Reigate station and the town's Priory Park, making it a lovely stop before a stroll.",
        image: "chalk-hills-bakery.jpeg",
        images: ["chalk-hills-bakery.jpeg","chalk-hills-bakery-2.jpeg" ],
        borderImage: "",
        address: "75 Bell St, Reigate RH2 7AN",
        lat: 51.235132,
        lng: -0.20398,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Aromas Artisan Cafe",
        locations: ["Weybridge", "Surrey"],
        website: "https://www.aromascafe.co.uk/",
        description: "Aromas is an independent artisan café on Church Street in the centre of Weybridge, serving high-quality coffee and freshly prepared food every day. The brunch menu includes plenty of vegan and vegetarian options, and everything is made fresh. It is a welcoming spot to sit with a coffee and watch the town go by, or to grab something on the go before a walk along the River Wey. Weybridge station is a short walk or bus ride away.",
        image: "aromas-artisan-cafe.jpeg",
        images: ["aromas-artisan-cafe.jpeg", "aromas-artisan-cafe-2.jpeg"],
        borderImage: "",
        address: "11 Church St, Weybridge KT13 8DE",
        lat: 51.372235,
        lng: -0.459766,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Charlie & Ginger",
        locations: ["Leatherhead", "Surrey"],
        website: "https://www.charlieandginger.co.uk/",
        description: "Charlie & Ginger is an independent speciality coffee house on North Street in Leatherhead, and a finalist for Best Café at the 2025 Muddy Stilettos Surrey Awards. It serves only speciality-grade coffee from London roastery Ozone, alongside a seasonal, entirely vegetarian brunch menu served from opening until 2pm every day, with vegan and gluten-free options on request. The carrot cake and biscoff cookies are baked in-house and well worth saving room for. Leatherhead station is just a few minutes' walk away.",
        image: "charlie-and-ginger.jpeg",
        images: ["charlie-and-ginger.jpeg", "charlie-and-ginger-2.jpeg"],
        borderImage: "",
        address: "1B North St, Leatherhead KT22 7AX",
        lat: 51.295631,
        lng: -0.330671,
        menu: "https://www.charlieandginger.co.uk/menus",
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Driftwood Cafe",
        locations: ["Emsworth", "Havant", "Hampshire"],
        website: "https://www.visit-hampshire.co.uk/food-and-drink/driftwood-cafe-p222301",
        description: "Driftwood Cafe is a friendly, independent café on the High Street of the pretty harbourside village of Emsworth. It is best known for its breakfasts – the cooked breakfast is a firm favourite – along with wholesome salad lunches, avocado toast brunches and good coffee. A lovely courtyard garden at the back makes it a perfect spot on a sunny day, and dogs are welcome. It is popular with locals and visitors exploring Chichester Harbour, so it can get busy at weekends. Emsworth train station is a short walk away.",
        image: "driftwood-cafe.jpeg",
        images: ["driftwood-cafe.jpeg", "driftwood-cafe-2.jpeg", "driftwood-cafe-3.jpeg"],
        borderImage: "",
        address: "44 High St, Emsworth PO10 7AW",
        lat: 50.846437,
        lng: -0.936018,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Happy Bean Coffee Bar",
        locations: ["Southampton", "Hampshire"],
        website: "https://www.happycow.net/reviews/happy-bean-southampton-249156",
        description: "Happy Bean is a small, independent and fully licensed coffee bar on Bedford Place, one of Southampton's liveliest streets for independent shops, restaurants and pubs. It takes its coffee seriously, using beans from Moonroast, the family-owned, award-winning speciality roaster based in Hampshire, with good plant-based milk options. It is a cosy spot for a catch-up or a quiet hour with a book, and is a short walk from Southampton Central station and the city's parks.",
        image: "happy-bean-tweak.jpeg",
        images: ["happy-bean-tweak.jpeg", "happy-bean-2.jpeg"],
        borderImage: "",
        address: "66 Bedford Pl, Southampton SO15 2DS",
        lat: 50.91323,
        lng: -1.406673,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Basil & Blue",
        locations: ["Chobham", "Woking", "Surrey"],
        website: "https://www.getsurrey.co.uk/whats-on/whats-on-news/visited-adorable-surrey-courtyard-coffee-28205556",
        description: "Basil & Blue is a one-of-a-kind coffee shop on the High Street of the village of Chobham, crowned Best Café in Surrey at the 2024 Muddy Stilettos Awards. Its tiny, beautifully decorated interior opens onto a spacious courtyard, and the café is a real community hub – there is a wall of rotating exhibitions by local artists and a weekly Monday run club whose members are rewarded with a free drink and flapjack. It is especially dog friendly, with complimentary blankets, tennis balls and chew toys for four-legged visitors.",
        image: "basil-and-blue.jpeg",
        images: ["basil-and-blue.jpeg", "basil-and-blue-2.jpeg"],
        borderImage: "",
        address: "88 High St, Chobham, Woking GU24 8LZ",
        lat: 51.347956,
        lng: -0.602468,
        menu: null,
        icons: [
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Cabinet Rooms",
        locations: ["Winchester", "Hampshire"],
        website: "https://www.cabinetrooms.co.uk/",
        description: "Cabinet Rooms is a little independent café-bar on Jewry Street, directly opposite the Theatre Royal in the heart of Winchester. It serves breakfasts and light lunches through the week, with a weekend brunch menu featuring avocado toast, a full English and a full veggie, alongside breakfast cocktails for those making a morning of it. In the evening a short supper menu makes it a handy spot for a bite before a show. Its central location on one of Winchester's best streets for independents means it is an easy walk from the train station and city bus stops.",
        image: "cabinet-rooms.jpeg",
        images: ["cabinet-rooms.jpeg", "cabinet-rooms-2.jpeg", "cabinet-rooms-3.jpeg"],
        borderImage: "",
        address: "1-2 De Lunn Buildings, Jewry St, Winchester SO23 8SA",
        lat: 51.065669,
        lng: -1.315757,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Babelas",
        locations: ["Winchester", "Hampshire"],
        website: "https://babelas.co.uk/",
        description: "Babelas is an independent, South African-inspired café on Stockbridge Road in Winchester, the second home of a family-run café that started in Lymington. It brings a fresh twist to breakfast, brunch and lunch, pairing good coffee with South African favourites and fresh, veg-packed brunch classics. Open from 7am on weekdays, it is ideal for an early coffee before work or a relaxed weekend brunch, and sits just a few minutes' walk from Winchester train station.",
        image: "babelas.jpeg",
        images: ["babelas.jpeg", "babelas-2.jpeg", "babelas-3.jpeg", "babelas-4.jpeg"],
        borderImage: "",
        address: "3a Stockbridge Rd, Winchester SO22 6RN",
        lat: 51.067444,
        lng: -1.323995,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Olive Fulflood",
        locations: ["Winchester", "Fulflood", "Hampshire"],
        website: "https://www.olivefulflood.com/",
        description: "Olive is an independent neighbourhood café on Stockbridge Road in Fulflood, the leafy residential corner of Winchester just west of the station. It opens early for coffee and breakfast – from 7.30am on weekdays – and is walk-in only during the day, making it an easy stop on the way to work or for a relaxed weekend catch-up. On Thursday, Friday and Saturday evenings it opens again for dinner, with tables available to book. It holds a top 5-star food hygiene rating and is a few minutes' walk from Winchester train station.",
        image: "olive-fulflood-2.jpeg",
        images: ["olive-fulflood-2.jpeg", "olive-fulflood-tweak.jpeg", "olive-fulflood-3.jpeg"],
        borderImage: "",
        address: "25 Stockbridge Rd, Winchester SO22 6RW",
        lat: 51.067991,
        lng: -1.325328,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Long Barn Café",
        locations: ["Alresford", "New Alresford", "Hampshire"],
        website: "https://www.longbarn.co.uk/",
        description: "Long Barn is a lifestyle shop and café set in an original vaulted barn at The Old Sheep Fair on the edge of Alresford – a site used since the Middle Ages to pen sheep for the town's famous sheep fair. Breakfast, brunch, lunch, cakes and coffee can be enjoyed inside or out in the pretty, plant-filled café garden, which smells of the lavender Long Barn grows in the summer months. The seasonal menu makes the most of locally grown ingredients, and the gooey chocolate brownies and lemon and lavender cake are not to be missed. Weekend brunch runs until 2pm.",
        image: "long-barn-cafe.jpeg",
        images: ["long-barn-cafe.jpeg", "long-barn-cafe-2.jpeg", "long-barn-cafe-3.jpeg"],
        borderImage: "",
        address: "The Old Sheep Fair, Bishops Sutton Rd, Alresford SO24 9EJ",
        lat: 51.08968,
        lng: -1.152382,
        menu: null,
        icons: [
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Headlands Farm Coffee Shop",
        locations: ["Wellow", "Romsey", "Hampshire"],
        website: "https://www.headlandsfarm.co.uk/",
        description: "Headlands Farm Coffee Shop is a family-run café on a working farm in the countryside near Romsey, on the edge of the New Forest. It serves good coffee, homemade cakes and light meals, with occasional pizza evenings, and has a tranquil garden that is perfect on a sunny day. Dogs are very welcome, making it a popular stop for walkers, and the farm is well signposted with ample parking on site. The venue is best reached by car.",
        image: "headlands-farm-coffee-shop.jpeg",
        images: ["headlands-farm-coffee-shop.jpeg", "headlands-farm-coffee-shop-2.jpeg", "headlands-farm-coffee-shop-3.jpeg"],
        borderImage: "",
        address: "Headlands Farm, Romsey Rd, Wellow, Romsey SO51 6BG",
        lat: 50.973977,
        lng: -1.56905,
        menu: null,
        icons: [
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Onsite Parking",
                url: "onsite-parking.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Coffeelogy",
        locations: ["Southampton", "Hampshire"],
        website: "https://www.coffeelogy.co.uk/",
        description: "Coffeelogy is an independent coffee shop in Southampton city centre that doubles as a design office and gallery, set on Vincent's Walk opposite Houndwell Park. Alongside carefully made coffee it serves pastries, vegan cakes and a light brunch menu, including an English breakfast plate with a vegan option. The creative, gallery-like interior makes it a calm spot to work or catch up, and a great place to grab a coffee before a stroll through the city's central parks. It is a short walk from the main shopping streets and bus stops.",
        image: "coffeelogy.jpeg",
        images: ["coffeelogy.jpeg", "coffeelogy-2.jpeg", "coffeelogy-3.jpeg"],
        borderImage: "",
        address: "1 Vincent's Walk, Southampton SO14 1JY",
        lat: 50.904255,
        lng: -1.402918,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Tarquin's Coffee Shop",
        locations: ["Netley", "Southampton", "Hampshire"],
        website: "https://tarquinscoffeeshop.co.uk/",
        description: "Tarquin's is an independent speciality coffee shop on Victoria Road in the village of Netley, which opened in 2025 and has quickly become a local favourite. It focuses on carefully made drinks and fresh food in a friendly neighbourhood setting. It makes an ideal stop before or after a visit to the nearby Netley Abbey ruins or a walk along the shore of Southampton Water at Royal Victoria Country Park. Netley railway station is just a few minutes' walk away.",
        image: "tarquins-coffee-shop-2.jpeg",
        images: ["tarquins-coffee-shop-2.jpeg", "tarquins-coffee-shop.jpeg", "tarquins-coffee-shop-3.jpeg"],
        borderImage: "",
        address: "34 Victoria Rd, Netley Abbey, Southampton SO31 5DG",
        lat: 50.875087,
        lng: -1.354967,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Cafe Twenty5",
        locations: ["Hindhead", "Haslemere", "Surrey"],
        website: "https://www.tripadvisor.co.uk/Restaurant_Review-g1022716-d21347232-Reviews-Cafe_Twenty5-Hindhead_Surrey_England.html",
        description: "Cafe Twenty5 is a small, friendly independent café on London Road in Hindhead, a stone's throw from the Devil's Punch Bowl and Hindhead Commons. Its menu of freshly made dishes includes hearty full breakfasts, sandwiches and a tempting selection of homemade cakes, all at very reasonable prices. It is a favourite with walkers looking to refuel after a loop of the Punch Bowl or Gibbet Hill, and holds a top 5-star food hygiene rating.",
        image: "cafe-twenty5.jpeg",
        images: ["cafe-twenty5.jpeg", "cafe-twenty5-2.jpeg"],
        borderImage: "",
        address: "25 London Rd, Hindhead GU26 6AB",
        lat: 51.113977,
        lng: -0.731886,
        menu: null,
        icons: [
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Ada's Delicatessen",
        locations: ["Great Bookham", "Leatherhead", "Surrey"],
        website: "https://www.adasdeli.co.uk/",
        description: "Ada's Delicatessen is a family-owned coffee shop and deli on the High Street in the village of Great Bookham, run by James and Harry, and a finalist for Best Café at the 2026 Muddy Stilettos Surrey Awards. Expect great coffee, fresh bakes and a deli counter with Mediterranean and British influences, with outdoor seating for sunny days. It is a perfect stop before or after a walk around the nearby National Trust estate at Polesden Lacey or across Bookham Common.",
        image: "adas-delicatessen.jpeg",
        images: ["adas-delicatessen.jpeg"],
        borderImage: "",
        address: "27 High St, Great Bookham, Leatherhead KT23 4AA",
        lat: 51.278778,
        lng: -0.373436,
        menu: null,
        icons: [],
        reviews: []
    },
    {
        name: "Art & Grind",
        locations: ["Guildford", "Surrey"],
        website: "https://www.artandgrind.co.uk/",
        description: "Art & Grind is an independent art and coffee house on the cobbles of Guildford's historic High Street, and a finalist for Best Café at the 2026 Muddy Stilettos Surrey Awards. Doubling as a gallery as much as a coffee shop, it serves coffee from Surrey's Copper Coffee Roasters alongside homemade cakes, and aims to draw out the artist in everyone. Upstairs, it runs art classes, watercolour workshops, clay painting and alcohol-free sip-and-paint evenings. It is a short walk from Guildford's train and bus stations.",
        image: "art-and-grind.jpeg",
        images: ["art-and-grind.jpeg"],
        borderImage: "",
        address: "165 High St, Guildford GU1 3AJ",
        lat: 51.236255,
        lng: -0.5709,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Blooms and Bakes",
        locations: ["Reigate", "Surrey"],
        website: "https://www.bloomsandbakes.co.uk/",
        description: "Blooms and Bakes is a charming tea room tucked away in Cage Yard, just off Reigate High Street, housed in a beautiful historic cottage. A finalist for Best Café at the 2026 Muddy Stilettos Surrey Awards, it is a lovely spot for coffee, homemade bakes and a proper pot of tea in a quieter corner of the town centre. Reigate station and Priory Park are both a short walk away.",
        image: "blooms-and-bakes.jpeg",
        images: ["blooms-and-bakes.jpeg"],
        borderImage: "",
        address: "The Cottage, 5 Cage Yard, High St, Reigate RH2 9AB",
        lat: 51.237451,
        lng: -0.207385,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Blossom",
        locations: ["Godstone", "Surrey"],
        website: "https://www.getsurrey.co.uk/whats-on/food-drink-news/10-best-cafes-surrey-named-33817506",
        description: "Blossom is a friendly village café in a cottage overlooking Godstone Green, and a finalist for Best Café at the 2026 Muddy Stilettos Surrey Awards. Its all-day brunch menu is the main draw, alongside good coffee, milkshakes and smoothies. Dogs are very welcome, making it a popular stop for walkers exploring the North Downs and the nearby Godstone Vineyards.",
        image: "blossom-godstone.jpeg",
        images: ["blossom-godstone.jpeg"],
        borderImage: "",
        address: "Green Cottage, Godstone Green, Godstone RH9 8DZ",
        lat: 51.248062,
        lng: -0.06725,
        menu: null,
        icons: [
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Bru & Bear",
        locations: ["Oxted", "Surrey"],
        website: "https://www.bruandbear.co.uk/",
        description: "Bru & Bear is an independent organic coffee shop on Station Road East in Oxted, and a finalist for Best Café at the 2026 Muddy Stilettos Surrey Awards. It serves brunch, lunch and sweet treats all week, with a dedicated Sunday brunch menu and Neapolitan pizza, and is consistently praised for its lovely atmosphere, friendly staff and great coffee. Dogs are welcome, and Oxted station is just across the road.",
        image: "bru-and-bear.jpeg",
        images: ["bru-and-bear.jpeg"],
        borderImage: "",
        address: "85 Station Rd East, Oxted RH8 0AX",
        lat: 51.257655,
        lng: -0.002855,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Dog Friendly",
                url: "dog-friendly.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Chai",
        locations: ["Banstead", "Surrey"],
        website: "https://www.cafechai.co.uk/",
        description: "Chai is a rustic, picture-perfect independent café on Banstead High Street, and a finalist for Best Café at the 2026 Muddy Stilettos Surrey Awards. It serves speciality coffee and tea – the dirty chai latte made with its own house blend is a must – alongside artisan cakes, including vegan options, and a brunch menu served until 2pm on weekdays and 3pm at weekends. A pretty courtyard garden offers plenty of outdoor seating. It gets very busy at weekends, so arrive early.",
        image: "chai-banstead.jpeg",
        images: ["chai-banstead.jpeg"],
        borderImage: "",
        address: "135 High St, Banstead SM7 2NS",
        lat: 51.323714,
        lng: -0.198326,
        menu: null,
        icons: [
            {
                type: "Accessible by Public Transport",
                url: "accessible-by-transport.jpeg",
            },
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            }
        ],
        reviews: []
    },
    {
        name: "Coffee at Kiwi House",
        locations: ["Limpsfield", "Oxted", "Surrey"],
        website: "https://nationaltrail.co.uk/en_GB/service/coffee-at-kiwi-house",
        description: "Coffee at Kiwi House is a charming family-run café on the High Street of Limpsfield village, just outside Oxted and a short walk from Limpsfield Common. It is known for quality coffee, fresh sandwiches and baguettes and generous breakfasts and lunches, with an excellent range of gluten-free cakes. Friendly, efficient service makes it a favourite with locals and with walkers on the nearby Greensand Way. It can get busy, so it is worth booking ahead.",
        image: "coffee-at-kiwi-house.jpeg",
        images: ["coffee-at-kiwi-house.jpeg"],
        borderImage: "",
        address: "Kiwi House, High St, Limpsfield, Oxted RH8 0DR",
        lat: 51.259004,
        lng: 0.013987,
        menu: null,
        icons: [
            {
                type: "Hot Food Available",
                url: "hot-food.jpeg",
            },
            {
                type: "Takes Bookings",
                url: "bookings.jpeg",
            }
        ],
        reviews: []
    },
]

export default cafes;