export interface Institution {
    id: string;
    name: string;
    category: string;
    description: string;
    position: [number, number];
    facultyCount: number | string;
    placementRate: string;
    established: number;
    color: string;
    projects?: { title: string; description: string }[];
    events?: string[];
}

export const institutions: Institution[] = [
    {
        "id": "cusat_admin",
        "name": "CUSAT Administrative Office",
        "category": "Admin",
        "description": "The main administrative block of the university featuring traditional Kerala architecture.",
        "position": [
            10.0448,
            76.3275
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1971,
        "color": "#64748b",
        "events": [
            "Orientation",
            "Syndicate Meeting"
        ]
    },
    {
        "id": "cusat_soe",
        "name": "School of Engineering (SOE)",
        "category": "Engineering",
        "description": "The largest academic establishment in CUSAT offering various B.Tech and M.Tech programs.",
        "position": [
            10.0416,
            76.3262
        ],
        "facultyCount": 115,
        "placementRate": "92%",
        "established": 1979,
        "color": "var(--color-brand-secondary)",
        "projects": [
            {
                "title": "Smart-Grid & Occupancy Optimizer",
                "description": "Green-Tech solution for university sustainability by creating localized IoT grid. Leads: Kevin Thomas & Diya Rose."
            },
            {
                "title": "CUSAT Nexus AI",
                "description": "RAG-based campus assistant modernizing student experience. Lead: Rahul S. Nair."
            }
        ],
        "events": [
            "Dhishna (National Techfest)",
            "Vipanchika (Arts Festival)",
            "Anti-Narcotics Club",
            "Nature Club",
            "Anti-Ragging Cell",
            "Training & Placement Cell",
            "NSS Units",
            "Sargam",
            "Tech Fest"
        ]
    },
    {
        "id": "cusat_library",
        "name": "University Library",
        "category": "Facility",
        "description": "The central computerized library serving the entire university system.",
        "position": [
            10.0435,
            76.3255
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1975,
        "color": "var(--text-muted)",
        "events": [
            "Book Fair",
            "Author Session",
            "Research Workshop"
        ]
    },
    {
        "id": "cusat_sms",
        "name": "School of Management Studies",
        "category": "Science",
        "description": "One of the oldest business schools in India offering MBA programs.",
        "position": [
            10.0425,
            76.328
        ],
        "facultyCount": 35,
        "placementRate": "88%",
        "established": 1964,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Talentime",
            "Management Conclave",
            "Alumni Meet"
        ]
    },
    {
        "id": "cusat_cs",
        "name": "Department of Computer Applications",
        "category": "Science",
        "description": "Focuses on MCA and research in computer applications and software development.",
        "position": [
            10.0405,
            76.327
        ],
        "facultyCount": 25,
        "placementRate": "95%",
        "established": 1980,
        "color": "var(--color-brand-tertiary)",
        "projects": [
            {
                "title": "CUSAT Nexus AI",
                "description": "RAG-based conversational AI for campus data. Lead Developer: Rahul S. Nair (M.Tech CSE)."
            }
        ],
        "events": [
            "Hackathon",
            "Coding Contest",
            "AI Seminar"
        ]
    },
    {
        "id": "cusat_physics",
        "name": "Department of Physics",
        "category": "Science",
        "description": "Renowned for its research in material science, optics, and theoretically physics.",
        "position": [
            10.045,
            76.329
        ],
        "facultyCount": 22,
        "placementRate": "70%",
        "established": 1962,
        "color": "var(--color-brand-tertiary)",
        "projects": [
            {
                "title": "ACARR Atmosphere-Viz",
                "description": "3D Web-GL engine for real-time radar data visualization. Project Head: Siddharth Menon."
            }
        ],
        "events": [
            "Science Talk",
            "Physics Quiz",
            "Lab Open Day"
        ]
    },
    {
        "id": "cusat_sls",
        "name": "School of Legal Studies",
        "category": "Humanities",
        "description": "Premier law school offering LLB, LLM, and PhD programs.",
        "position": [
            10.046,
            76.326
        ],
        "facultyCount": 18,
        "placementRate": "85%",
        "established": 1962,
        "color": "var(--color-brand-primary)",
        "events": [
            "Moot Court",
            "Legal Aid Clinic",
            "Debate Competition"
        ]
    },
    {
        "id": "cusat_sanathana",
        "name": "Sanathana Boys Hostel",
        "category": "Hostel",
        "description": "Major residential facility for male engineering students.",
        "position": [
            10.038,
            76.3245
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1985,
        "color": "#f59e0b",
        "events": [
            "Hostel Day",
            "Sports Tournament",
            "Cultural Night"
        ]
    },
    {
        "id": "cusat_anaswara",
        "name": "Anaswara Girls Hostel",
        "category": "Hostel",
        "description": "Primary residential facility for female students on campus.",
        "position": [
            10.0475,
            76.3285
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1990,
        "color": "#f59e0b",
        "events": [
            "Womens Day Celebration",
            "Hostel Fest",
            "Badminton Match"
        ]
    },
    {
        "id": "cusat_canteen",
        "name": "Campus Coffee House",
        "category": "Canteen",
        "description": "The central hub for student dining and socialization.",
        "position": [
            10.043,
            76.3265
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1982,
        "color": "#ef4444",
        "events": [
            "Food Fest",
            "Music Jam"
        ]
    },
    {
        "id": "cusat_photonics",
        "name": "International School of Photonics",
        "category": "Science",
        "description": "A center of excellence for laser research and optoelectronics.",
        "position": [
            10.0442,
            76.3305
        ],
        "facultyCount": 12,
        "placementRate": "80%",
        "established": 1995,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Photonics Symposium",
            "Optics Workshop"
        ]
    },
    {
        "id": "cusat_oat",
        "name": "Open Air Theatre (OAT)",
        "category": "Facility",
        "description": "The primary venue for university cultural festivals and large gatherings.",
        "position": [
            10.041,
            76.325
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1988,
        "color": "var(--text-muted)",
        "events": [
            "Arts Fest Main Stage",
            "DJ Night",
            "Sargam Finale"
        ]
    },
    {
        "id": "cusat_amenity",
        "name": "Student Amenity Centre",
        "category": "Facility",
        "description": "Houses indoor games, gymnasium, and student union offices.",
        "position": [
            10.0395,
            76.3265
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 2005,
        "color": "var(--text-muted)",
        "events": [
            "Indoor Games",
            "Union Meeting",
            "Table Tennis Tourney"
        ]
    },
    {
        "id": "cusat_siberia",
        "name": "Siberia Campus (SOE)",
        "category": "Engineering",
        "description": "The extension campus of the School of Engineering.",
        "position": [
            10.0365,
            76.328
        ],
        "facultyCount": 40,
        "placementRate": "90%",
        "established": 2002,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Tech Workshop",
            "Lab Session"
        ]
    },
    {
        "id": "cusat_smg",
        "name": "School of Marine Sciences",
        "category": "Science",
        "description": "Premier institute for marine research.",
        "position": [
            10.0465,
            76.3255
        ],
        "facultyCount": 28,
        "placementRate": "75%",
        "established": 1938,
        "color": "var(--color-brand-tertiary)",
        "projects": [
            {
                "title": "Autonomous Estuary Monitor",
                "description": "IoT fleet of autonomous buoys for ecological monitoring of Cochin Estuary. Lead: Anjali Krishna."
            }
        ],
        "events": [
            "Oceanography Seminar",
            "Coastal Cleanup Drive"
        ]
    },
    {
        "id": "cusat_maths",
        "name": "Department of Mathematics",
        "category": "Science",
        "description": "Center for pure and applied mathematics research.",
        "position": [
            10.0452,
            76.3282
        ],
        "facultyCount": 15,
        "placementRate": "60%",
        "established": 1976,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Math Quiz",
            "Pi Day Celebration"
        ]
    },
    {
        "id": "cusat_stats",
        "name": "Department of Statistics",
        "category": "Science",
        "description": "Renowned for data analysis and statistical modeling.",
        "position": [
            10.0455,
            76.3288
        ],
        "facultyCount": 12,
        "placementRate": "78%",
        "established": 1996,
        "color": "var(--color-brand-tertiary)",
        "projects": [
            {
                "title": "AI Career Path Mapper",
                "description": "Graph-based tool mapping alumni career arcs to recommend electives. Lead: Meera Govind."
            }
        ],
        "events": [
            "Data Science Workshop",
            "Statistics Symposium"
        ]
    },
    {
        "id": "cusat_sst",
        "name": "Department of Ship Technology",
        "category": "Engineering",
        "description": "One of the pioneers in naval architecture education.",
        "position": [
            10.0435,
            76.3288
        ],
        "facultyCount": 18,
        "placementRate": "98%",
        "established": 1974,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Naval Architecture Quest",
            "Ship Design Contest"
        ]
    },
    {
        "id": "cusat_inst_tech",
        "name": "Department of Instrumentation",
        "category": "Engineering",
        "description": "Focuses on advanced instrumentation and control systems.",
        "position": [
            10.044,
            76.3292
        ],
        "facultyCount": 14,
        "placementRate": "85%",
        "established": 1995,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Robotics Workshop",
            "Instrumentation Expo"
        ]
    },
    {
        "id": "cusat_psrt",
        "name": "Department of Polymer Science and Rubber Technology",
        "category": "Engineering",
        "description": "Specialized in polymer chemistry and engineering.",
        "position": [
            10.0428,
            76.3295
        ],
        "facultyCount": 16,
        "placementRate": "88%",
        "established": 1971,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Polymer Symposium",
            "Material Science Talk"
        ]
    },
    {
        "id": "cusat_bt",
        "name": "Department of Biotechnology",
        "category": "Science",
        "description": "Advanced research in microbiology and genetic engineering.",
        "position": [
            10.048,
            76.329
        ],
        "facultyCount": 20,
        "placementRate": "72%",
        "established": 1991,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Bio-Fest",
            "Gene Editing Workshop"
        ]
    },
    {
        "id": "cusat_chem",
        "name": "Department of Applied Chemistry",
        "category": "Science",
        "description": "Conducts vital research in chemical sciences.",
        "position": [
            10.0472,
            76.33
        ],
        "facultyCount": 24,
        "placementRate": "65%",
        "established": 1976,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Chemistry Magic Show",
            "Lab Tour"
        ]
    },
    {
        "id": "cusat_atm",
        "name": "Department of Atmospheric Sciences",
        "category": "Science",
        "description": "Focuses on meteorology and climate studies.",
        "position": [
            10.0468,
            76.3312
        ],
        "facultyCount": 10,
        "placementRate": "60%",
        "established": 1996,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Climate Change Seminar",
            "Weather Forecasting Workshop"
        ]
    },
    {
        "id": "cusat_cist",
        "name": "Centre for Information Science and Technology",
        "category": "Science",
        "description": "Hub for advanced computer science research.",
        "position": [
            10.041,
            76.3275
        ],
        "facultyCount": 12,
        "placementRate": "90%",
        "established": 2000,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Tech Talk",
            "Cybersecurity Workshop"
        ]
    },
    {
        "id": "cusat_dod",
        "name": "Department of Ocean Development",
        "category": "Science",
        "description": "Marine biology and ocean ecosystem studies.",
        "position": [
            10.046,
            76.3245
        ],
        "facultyCount": 15,
        "placementRate": "70%",
        "established": 1998,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Ocean Day",
            "Marine Life Expo"
        ]
    },
    {
        "id": "cusat_sahara",
        "name": "Sahara Boys Hostel",
        "category": "Hostel",
        "description": "Large boys hostel equipped with common reading rooms.",
        "position": [
            10.0375,
            76.325
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1992,
        "color": "#f59e0b",
        "events": [
            "Hostel Football Cup",
            "Movie Night"
        ]
    },
    {
        "id": "cusat_sarovar",
        "name": "Sarovar Boys Hostel",
        "category": "Hostel",
        "description": "B.Tech students residential complex.",
        "position": [
            10.037,
            76.324
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1995,
        "color": "#f59e0b",
        "events": [
            "Cricket Match",
            "Cultural Meet"
        ]
    },
    {
        "id": "cusat_alakananda",
        "name": "Alakananda Girls Hostel",
        "category": "Hostel",
        "description": "One of the established girls hostels in the campus.",
        "position": [
            10.0485,
            76.328
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1998,
        "color": "#f59e0b",
        "events": [
            "Womens Day",
            "Hostel Day"
        ]
    },
    {
        "id": "cusat_health",
        "name": "University Health Centre",
        "category": "Facility",
        "description": "Provides medical care and consultation to students and staff.",
        "position": [
            10.0435,
            76.3245
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1980,
        "color": "var(--text-muted)",
        "events": [
            "Blood Donation Camp",
            "Free Checkup"
        ]
    },
    {
        "id": "cusat_post",
        "name": "CUSAT Post Office",
        "category": "Admin",
        "description": "The central campus post office.",
        "position": [
            10.0442,
            76.3265
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1978,
        "color": "#64748b",
        "events": []
    },
    {
        "id": "cusat_bank",
        "name": "SBI CUSAT Branch",
        "category": "Facility",
        "description": "State Bank of India branch catering to university needs.",
        "position": [
            10.0445,
            76.3268
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1982,
        "color": "var(--text-muted)",
        "events": []
    },
    {
        "id": "cusat_kse",
        "name": "Kerala School of Mathematics",
        "category": "Science",
        "description": "Advanced research institute in mathematical sciences.",
        "position": [
            10.045,
            76.332
        ],
        "facultyCount": 8,
        "placementRate": "50%",
        "established": 2008,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Math Seminar"
        ]
    },
    {
        "id": "cusat_ceg",
        "name": "Centre for Excellence in General Engineering",
        "category": "Engineering",
        "description": "General engineering workshops and labs.",
        "position": [
            10.0415,
            76.3285
        ],
        "facultyCount": 20,
        "placementRate": "100%",
        "established": 2010,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Workshop Demo"
        ]
    },
    {
        "id": "cusat_sports",
        "name": "University Stadium",
        "category": "Facility",
        "description": "Main sports ground including athletic tracks.",
        "position": [
            10.039,
            76.328
        ],
        "facultyCount": "N/A",
        "placementRate": "N/A",
        "established": 1985,
        "color": "var(--text-muted)",
        "events": [
            "Annual Sports Meet",
            "Inter-college Football"
        ]
    },
    {
        "id": "cusat_gen_1",
        "name": "Research Facility for Pharmacy",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Pharmacy.",
        "position": [
            10.027416061011719,
            76.33617694597244
        ],
        "facultyCount": 20,
        "placementRate": "61%",
        "established": 2017,
        "color": "var(--color-brand-primary)",
        "events": [
            "Pharmacy Tech Fest",
            "Pharmacy Mock Interview"
        ]
    },
    {
        "id": "cusat_gen_2",
        "name": "School of Data Analytics",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Data Analytics.",
        "position": [
            10.044566244562986,
            76.32940410611732
        ],
        "facultyCount": 19,
        "placementRate": "80%",
        "established": 1982,
        "color": "var(--color-brand-primary)",
        "events": [
            "Data Analytics Symposium",
            "Data Analytics Ideathon",
            "Data Analytics Seminar"
        ]
    },
    {
        "id": "cusat_gen_3",
        "name": "Research Facility for Entrepreneurship",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Entrepreneurship.",
        "position": [
            10.052670392521279,
            76.31609528172095
        ],
        "facultyCount": 12,
        "placementRate": "97%",
        "established": 2002,
        "color": "#10b981",
        "events": [
            "Entrepreneurship Project Expo",
            "Entrepreneurship Career Fair",
            "Entrepreneurship Sports Event"
        ]
    },
    {
        "id": "cusat_gen_4",
        "name": "Department of Public Health",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Public Health.",
        "position": [
            10.040591597418212,
            76.31167726005773
        ],
        "facultyCount": 34,
        "placementRate": "97%",
        "established": 2013,
        "color": "var(--color-brand-primary)",
        "events": [
            "Public Health Ideathon",
            "Public Health Alumni Talk",
            "Public Health Exhibition",
            "Public Health Open Day"
        ]
    },
    {
        "id": "cusat_gen_5",
        "name": "School of Public Health",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Public Health.",
        "position": [
            10.035849682492564,
            76.31540814276583
        ],
        "facultyCount": 17,
        "placementRate": "75%",
        "established": 2002,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Public Health Open Day"
        ]
    },
    {
        "id": "cusat_gen_6",
        "name": "Research Facility for Chemical Engineering",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Chemical Engineering.",
        "position": [
            10.044055261856727,
            76.317441225661
        ],
        "facultyCount": 7,
        "placementRate": "60%",
        "established": 1990,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Chemical Engineering Codeathon",
            "Chemical Engineering Project Expo",
            "Chemical Engineering Career Fair",
            "Chemical Engineering Cultural Meet"
        ]
    },
    {
        "id": "cusat_gen_7",
        "name": "Department of English",
        "category": "Science",
        "description": "Focuses on advanced studies and research in English.",
        "position": [
            10.05201117514619,
            76.31310459203412
        ],
        "facultyCount": 30,
        "placementRate": "88%",
        "established": 2007,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "English Alumni Talk",
            "English Seminar",
            "English Research Showcase"
        ]
    },
    {
        "id": "cusat_gen_8",
        "name": "School of Astrophysics",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Astrophysics.",
        "position": [
            10.047150941858462,
            76.3100799592913
        ],
        "facultyCount": 33,
        "placementRate": "67%",
        "established": 2005,
        "color": "var(--text-muted)",
        "events": [
            "Astrophysics Symposium",
            "Astrophysics Tournament",
            "Astrophysics Exhibition",
            "Astrophysics Hackathon"
        ]
    },
    {
        "id": "cusat_gen_9",
        "name": "Institute of Nursing",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Nursing.",
        "position": [
            10.046902669795438,
            76.3265711855691
        ],
        "facultyCount": 5,
        "placementRate": "94%",
        "established": 1999,
        "color": "var(--color-brand-primary)",
        "events": [
            "Nursing Guest Lecture",
            "Nursing Alumni Talk",
            "Nursing Ideathon",
            "Nursing Guest Lecture"
        ]
    },
    {
        "id": "cusat_gen_10",
        "name": "Institute of Pharmacy",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Pharmacy.",
        "position": [
            10.054028411329863,
            76.33000617202796
        ],
        "facultyCount": 29,
        "placementRate": "72%",
        "established": 1981,
        "color": "var(--text-muted)",
        "events": [
            "Pharmacy Symposium",
            "Pharmacy Workshop",
            "Pharmacy Tech Fest"
        ]
    },
    {
        "id": "cusat_gen_11",
        "name": "School of Business Analytics",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Business Analytics.",
        "position": [
            10.036659869049016,
            76.33616119825919
        ],
        "facultyCount": 12,
        "placementRate": "61%",
        "established": 2004,
        "color": "var(--text-muted)",
        "events": [
            "Business Analytics Alumni Talk",
            "Business Analytics Alumni Talk"
        ]
    },
    {
        "id": "cusat_gen_12",
        "name": "School of Energy Studies",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Energy Studies.",
        "position": [
            10.036683215082183,
            76.33287057429803
        ],
        "facultyCount": 34,
        "placementRate": "70%",
        "established": 2004,
        "color": "#10b981",
        "events": [
            "Energy Studies Quiz",
            "Energy Studies Tournament",
            "Energy Studies Research Showcase"
        ]
    },
    {
        "id": "cusat_gen_13",
        "name": "Department of Water Resources",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Water Resources.",
        "position": [
            10.043373664166358,
            76.33918883959912
        ],
        "facultyCount": 21,
        "placementRate": "67%",
        "established": 1999,
        "color": "var(--text-muted)",
        "events": [
            "Water Resources Tech Fest",
            "Water Resources Codeathon",
            "Water Resources Research Showcase",
            "Water Resources Conference"
        ]
    },
    {
        "id": "cusat_gen_14",
        "name": "Centre for History",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in History.",
        "position": [
            10.051950287125486,
            76.32801703015726
        ],
        "facultyCount": 11,
        "placementRate": "74%",
        "established": 2000,
        "color": "#64748b",
        "events": [
            "History Exhibition"
        ]
    },
    {
        "id": "cusat_gen_15",
        "name": "Institute of Materials Science",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Materials Science.",
        "position": [
            10.033574285495032,
            76.33960227716118
        ],
        "facultyCount": 31,
        "placementRate": "70%",
        "established": 1988,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Materials Science Research Showcase",
            "Materials Science Cultural Meet"
        ]
    },
    {
        "id": "cusat_gen_16",
        "name": "Research Facility for Mechatronics",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Mechatronics.",
        "position": [
            10.04800151502831,
            76.33780044492018
        ],
        "facultyCount": 11,
        "placementRate": "68%",
        "established": 1990,
        "color": "#f59e0b",
        "events": [
            "Mechatronics Exhibition"
        ]
    },
    {
        "id": "cusat_gen_17",
        "name": "School of Seismology",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Seismology.",
        "position": [
            10.026486623668568,
            76.32479265315591
        ],
        "facultyCount": 31,
        "placementRate": "95%",
        "established": 1986,
        "color": "var(--color-brand-primary)",
        "events": [
            "Seismology Exhibition",
            "Seismology Guest Lecture",
            "Seismology Mock Interview",
            "Seismology Exhibition"
        ]
    },
    {
        "id": "cusat_gen_18",
        "name": "Research Facility for Psychology",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Psychology.",
        "position": [
            10.038271070638233,
            76.32640526736864
        ],
        "facultyCount": 19,
        "placementRate": "87%",
        "established": 1985,
        "color": "#64748b",
        "events": [
            "Psychology Debate"
        ]
    },
    {
        "id": "cusat_gen_19",
        "name": "Research Facility for Sociology",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Sociology.",
        "position": [
            10.041612234023729,
            76.3333689690964
        ],
        "facultyCount": 19,
        "placementRate": "78%",
        "established": 1999,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Sociology Mock Interview",
            "Sociology Mock Interview"
        ]
    },
    {
        "id": "cusat_gen_20",
        "name": "School of Marketing",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Marketing.",
        "position": [
            10.051875942074734,
            76.33287453537056
        ],
        "facultyCount": 34,
        "placementRate": "86%",
        "established": 1986,
        "color": "var(--text-muted)",
        "events": [
            "Marketing Mock Interview",
            "Marketing Workshop"
        ]
    },
    {
        "id": "cusat_gen_21",
        "name": "Department of Economics",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Economics.",
        "position": [
            10.03311998286905,
            76.33832526804991
        ],
        "facultyCount": 22,
        "placementRate": "60%",
        "established": 2019,
        "color": "#10b981",
        "events": [
            "Economics Symposium",
            "Economics Codeathon",
            "Economics Symposium",
            "Economics Conference"
        ]
    },
    {
        "id": "cusat_gen_22",
        "name": "Research Facility for Robotics",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Robotics.",
        "position": [
            10.03512876438921,
            76.3244887399621
        ],
        "facultyCount": 6,
        "placementRate": "79%",
        "established": 2016,
        "color": "var(--text-muted)",
        "events": [
            "Robotics Sports Event",
            "Robotics Conference",
            "Robotics Seminar"
        ]
    },
    {
        "id": "cusat_gen_23",
        "name": "Institute of Systems Biology",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Systems Biology.",
        "position": [
            10.052952326302208,
            76.32756517136909
        ],
        "facultyCount": 15,
        "placementRate": "73%",
        "established": 2008,
        "color": "#10b981",
        "events": [
            "Systems Biology Open Day",
            "Systems Biology Hackathon",
            "Systems Biology Guest Lecture"
        ]
    },
    {
        "id": "cusat_gen_24",
        "name": "Centre for Food Technology",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Food Technology.",
        "position": [
            10.034326238101734,
            76.31530391846152
        ],
        "facultyCount": 32,
        "placementRate": "75%",
        "established": 1993,
        "color": "var(--text-muted)",
        "events": [
            "Food Technology Workshop",
            "Food Technology Codeathon",
            "Food Technology Tournament",
            "Food Technology Cultural Meet"
        ]
    },
    {
        "id": "cusat_gen_25",
        "name": "School of Seismology",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Seismology.",
        "position": [
            10.045402350245181,
            76.32648912846045
        ],
        "facultyCount": 34,
        "placementRate": "90%",
        "established": 1990,
        "color": "var(--color-brand-primary)",
        "events": [
            "Seismology Workshop",
            "Seismology Quiz"
        ]
    },
    {
        "id": "cusat_gen_26",
        "name": "School of Electrical Engineering",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Electrical Engineering.",
        "position": [
            10.040255717147526,
            76.32105815250834
        ],
        "facultyCount": 23,
        "placementRate": "85%",
        "established": 2015,
        "color": "var(--color-brand-primary)",
        "events": [
            "Electrical Engineering Career Fair",
            "Electrical Engineering Tournament",
            "Electrical Engineering Exhibition",
            "Electrical Engineering Research Showcase"
        ]
    },
    {
        "id": "cusat_gen_27",
        "name": "Research Facility for Nanotechnology",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Nanotechnology.",
        "position": [
            10.054597620460367,
            76.31059792278938
        ],
        "facultyCount": 20,
        "placementRate": "74%",
        "established": 1995,
        "color": "#10b981",
        "events": [
            "Nanotechnology Alumni Talk"
        ]
    },
    {
        "id": "cusat_gen_28",
        "name": "Research Facility for Smart Systems",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Smart Systems.",
        "position": [
            10.051965255201392,
            76.3293485137695
        ],
        "facultyCount": 14,
        "placementRate": "63%",
        "established": 1997,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Smart Systems Debate",
            "Smart Systems Research Showcase"
        ]
    },
    {
        "id": "cusat_gen_29",
        "name": "Research Facility for Business Analytics",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Business Analytics.",
        "position": [
            10.050229518681755,
            76.3288829265156
        ],
        "facultyCount": 34,
        "placementRate": "89%",
        "established": 2018,
        "color": "var(--text-muted)",
        "events": [
            "Business Analytics Ideathon"
        ]
    },
    {
        "id": "cusat_gen_30",
        "name": "Research Facility for Agricultural Sciences",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Agricultural Sciences.",
        "position": [
            10.039509325434395,
            76.33599914722396
        ],
        "facultyCount": 27,
        "placementRate": "81%",
        "established": 1986,
        "color": "#f59e0b",
        "events": [
            "Agricultural Sciences Career Fair",
            "Agricultural Sciences Guest Lecture"
        ]
    },
    {
        "id": "cusat_gen_31",
        "name": "Centre for Chemical Engineering",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Chemical Engineering.",
        "position": [
            10.050150551721124,
            76.33569459017572
        ],
        "facultyCount": 6,
        "placementRate": "61%",
        "established": 1990,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Chemical Engineering Sports Event",
            "Chemical Engineering Debate",
            "Chemical Engineering Quiz"
        ]
    },
    {
        "id": "cusat_gen_32",
        "name": "Department of Automobile Engineering",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Automobile Engineering.",
        "position": [
            10.051139772782697,
            76.33796857575581
        ],
        "facultyCount": 21,
        "placementRate": "72%",
        "established": 1989,
        "color": "#10b981",
        "events": [
            "Automobile Engineering Panel Discussion",
            "Automobile Engineering Quiz",
            "Automobile Engineering Debate",
            "Automobile Engineering Guest Lecture"
        ]
    },
    {
        "id": "cusat_gen_33",
        "name": "Department of Music",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Music.",
        "position": [
            10.036529343943728,
            76.32788149573206
        ],
        "facultyCount": 11,
        "placementRate": "69%",
        "established": 2006,
        "color": "var(--color-brand-primary)",
        "events": [
            "Music Codeathon"
        ]
    },
    {
        "id": "cusat_gen_34",
        "name": "Research Facility for Smart Systems",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Smart Systems.",
        "position": [
            10.050233459310355,
            76.31811086832867
        ],
        "facultyCount": 28,
        "placementRate": "81%",
        "established": 1981,
        "color": "#64748b",
        "events": [
            "Smart Systems Workshop",
            "Smart Systems Debate",
            "Smart Systems Conference"
        ]
    },
    {
        "id": "cusat_gen_35",
        "name": "Department of English",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in English.",
        "position": [
            10.031249075368194,
            76.31217287980276
        ],
        "facultyCount": 11,
        "placementRate": "71%",
        "established": 2003,
        "color": "var(--color-brand-secondary)",
        "events": [
            "English Codeathon",
            "English Hackathon",
            "English Symposium",
            "English Quiz"
        ]
    },
    {
        "id": "cusat_gen_36",
        "name": "Advanced Lab for Smart Systems",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Smart Systems.",
        "position": [
            10.036259677854606,
            76.31034201982719
        ],
        "facultyCount": 34,
        "placementRate": "88%",
        "established": 1998,
        "color": "#64748b",
        "events": [
            "Smart Systems Project Expo",
            "Smart Systems Cultural Meet"
        ]
    },
    {
        "id": "cusat_gen_37",
        "name": "School of Psychology",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Psychology.",
        "position": [
            10.031128306195644,
            76.31350780343406
        ],
        "facultyCount": 5,
        "placementRate": "98%",
        "established": 2011,
        "color": "#64748b",
        "events": [
            "Psychology Hackathon"
        ]
    },
    {
        "id": "cusat_gen_38",
        "name": "Institute of Disaster Management",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Disaster Management.",
        "position": [
            10.03895065790187,
            76.33350744406475
        ],
        "facultyCount": 5,
        "placementRate": "62%",
        "established": 1986,
        "color": "var(--text-muted)",
        "events": [
            "Disaster Management Alumni Talk",
            "Disaster Management Workshop",
            "Disaster Management Ideathon",
            "Disaster Management Conference"
        ]
    },
    {
        "id": "cusat_gen_39",
        "name": "School of English",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in English.",
        "position": [
            10.052286299757855,
            76.33524611283109
        ],
        "facultyCount": 28,
        "placementRate": "60%",
        "established": 1985,
        "color": "#f59e0b",
        "events": [
            "English Ideathon"
        ]
    },
    {
        "id": "cusat_gen_40",
        "name": "School of Political Science",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Political Science.",
        "position": [
            10.054800910434434,
            76.3253241519364
        ],
        "facultyCount": 17,
        "placementRate": "76%",
        "established": 2001,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Political Science Seminar",
            "Political Science Ideathon"
        ]
    },
    {
        "id": "cusat_gen_41",
        "name": "School of Public Health",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Public Health.",
        "position": [
            10.030115423092262,
            76.33234507638122
        ],
        "facultyCount": 11,
        "placementRate": "72%",
        "established": 1983,
        "color": "#10b981",
        "events": [
            "Public Health Conference"
        ]
    },
    {
        "id": "cusat_gen_42",
        "name": "School of IoT Integration",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in IoT Integration.",
        "position": [
            10.045382507929384,
            76.3146458363689
        ],
        "facultyCount": 29,
        "placementRate": "68%",
        "established": 2017,
        "color": "var(--text-muted)",
        "events": [
            "IoT Integration Sports Event",
            "IoT Integration Research Showcase"
        ]
    },
    {
        "id": "cusat_gen_43",
        "name": "Department of Foreign Languages",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Foreign Languages.",
        "position": [
            10.041884848204498,
            76.31352762321102
        ],
        "facultyCount": 25,
        "placementRate": "64%",
        "established": 1984,
        "color": "var(--text-muted)",
        "events": [
            "Foreign Languages Workshop",
            "Foreign Languages Project Expo",
            "Foreign Languages Panel Discussion",
            "Foreign Languages Workshop"
        ]
    },
    {
        "id": "cusat_gen_44",
        "name": "Research Facility for Political Science",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Political Science.",
        "position": [
            10.041125484809578,
            76.31121125541624
        ],
        "facultyCount": 5,
        "placementRate": "65%",
        "established": 2005,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Political Science Project Expo",
            "Political Science Symposium"
        ]
    },
    {
        "id": "cusat_gen_45",
        "name": "Institute of Food Technology",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Food Technology.",
        "position": [
            10.04430954766545,
            76.32153254302072
        ],
        "facultyCount": 14,
        "placementRate": "69%",
        "established": 2003,
        "color": "#64748b",
        "events": [
            "Food Technology Debate",
            "Food Technology Debate"
        ]
    },
    {
        "id": "cusat_gen_46",
        "name": "Centre for Seismology",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Seismology.",
        "position": [
            10.05153802001199,
            76.338494353835
        ],
        "facultyCount": 32,
        "placementRate": "90%",
        "established": 1998,
        "color": "#64748b",
        "events": [
            "Seismology Open Day",
            "Seismology Sports Event"
        ]
    },
    {
        "id": "cusat_gen_47",
        "name": "Centre for Sociology",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Sociology.",
        "position": [
            10.036587970317553,
            76.33823139266559
        ],
        "facultyCount": 32,
        "placementRate": "70%",
        "established": 1980,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Sociology Debate",
            "Sociology Mock Interview",
            "Sociology Workshop"
        ]
    },
    {
        "id": "cusat_gen_48",
        "name": "Research Facility for Environmental Science",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Environmental Science.",
        "position": [
            10.049746054238424,
            76.31981381970549
        ],
        "facultyCount": 19,
        "placementRate": "97%",
        "established": 1980,
        "color": "var(--color-brand-primary)",
        "events": [
            "Environmental Science Ideathon"
        ]
    },
    {
        "id": "cusat_gen_49",
        "name": "Centre for English",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in English.",
        "position": [
            10.05277924906072,
            76.32112193469358
        ],
        "facultyCount": 12,
        "placementRate": "66%",
        "established": 1999,
        "color": "#f59e0b",
        "events": [
            "English Guest Lecture",
            "English Research Showcase",
            "English Hackathon"
        ]
    },
    {
        "id": "cusat_gen_50",
        "name": "Research Facility for Materials Science",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Materials Science.",
        "position": [
            10.040996715365551,
            76.32372438599235
        ],
        "facultyCount": 12,
        "placementRate": "82%",
        "established": 2005,
        "color": "var(--text-muted)",
        "events": [
            "Materials Science Cultural Meet",
            "Materials Science Debate",
            "Materials Science Project Expo"
        ]
    },
    {
        "id": "cusat_gen_51",
        "name": "School of Disaster Management",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Disaster Management.",
        "position": [
            10.031425487511964,
            76.31465905345391
        ],
        "facultyCount": 8,
        "placementRate": "86%",
        "established": 1982,
        "color": "#64748b",
        "events": [
            "Disaster Management Exhibition",
            "Disaster Management Debate",
            "Disaster Management Seminar",
            "Disaster Management Workshop"
        ]
    },
    {
        "id": "cusat_gen_52",
        "name": "School of Communication",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Communication.",
        "position": [
            10.02550696313555,
            76.31898147376307
        ],
        "facultyCount": 5,
        "placementRate": "88%",
        "established": 1982,
        "color": "var(--color-brand-primary)",
        "events": [
            "Communication Project Expo",
            "Communication Conference",
            "Communication Symposium"
        ]
    },
    {
        "id": "cusat_gen_53",
        "name": "Research Facility for Energy Studies",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Energy Studies.",
        "position": [
            10.050671130543833,
            76.33705155647759
        ],
        "facultyCount": 27,
        "placementRate": "60%",
        "established": 2002,
        "color": "var(--color-brand-primary)",
        "events": [
            "Energy Studies Conference"
        ]
    },
    {
        "id": "cusat_gen_54",
        "name": "School of Aeronautics",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Aeronautics.",
        "position": [
            10.045168746545086,
            76.32312022027293
        ],
        "facultyCount": 13,
        "placementRate": "82%",
        "established": 2007,
        "color": "#64748b",
        "events": [
            "Aeronautics Symposium",
            "Aeronautics Symposium"
        ]
    },
    {
        "id": "cusat_gen_55",
        "name": "Department of Oceanography",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Oceanography.",
        "position": [
            10.027539003571881,
            76.32763944766941
        ],
        "facultyCount": 23,
        "placementRate": "88%",
        "established": 2018,
        "color": "var(--text-muted)",
        "events": [
            "Oceanography Mock Interview"
        ]
    },
    {
        "id": "cusat_gen_56",
        "name": "Centre for Geology",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Geology.",
        "position": [
            10.053355487772121,
            76.328666696726
        ],
        "facultyCount": 6,
        "placementRate": "91%",
        "established": 2004,
        "color": "#64748b",
        "events": [
            "Geology Workshop",
            "Geology Guest Lecture"
        ]
    },
    {
        "id": "cusat_gen_57",
        "name": "Advanced Lab for Cyber Security",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Cyber Security.",
        "position": [
            10.054113674659007,
            76.3378567838426
        ],
        "facultyCount": 33,
        "placementRate": "93%",
        "established": 1994,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Cyber Security Debate",
            "Cyber Security Panel Discussion",
            "Cyber Security Mock Interview",
            "Cyber Security Cultural Meet"
        ]
    },
    {
        "id": "cusat_gen_58",
        "name": "Centre for Water Resources",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Water Resources.",
        "position": [
            10.045135149705963,
            76.32840621376492
        ],
        "facultyCount": 20,
        "placementRate": "83%",
        "established": 1980,
        "color": "var(--color-brand-primary)",
        "events": [
            "Water Resources Open Day",
            "Water Resources Career Fair",
            "Water Resources Open Day",
            "Water Resources Hackathon"
        ]
    },
    {
        "id": "cusat_gen_59",
        "name": "Institute of Theatre",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Theatre.",
        "position": [
            10.030073322983116,
            76.31363308608455
        ],
        "facultyCount": 20,
        "placementRate": "72%",
        "established": 1988,
        "color": "var(--color-brand-primary)",
        "events": [
            "Theatre Workshop",
            "Theatre Seminar"
        ]
    },
    {
        "id": "cusat_gen_60",
        "name": "Department of Geography",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Geography.",
        "position": [
            10.037779214570168,
            76.31674031045704
        ],
        "facultyCount": 10,
        "placementRate": "74%",
        "established": 2001,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Geography Quiz",
            "Geography Guest Lecture",
            "Geography Quiz"
        ]
    },
    {
        "id": "cusat_gen_61",
        "name": "Centre for IoT Integration",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in IoT Integration.",
        "position": [
            10.02843259561732,
            76.31871740114092
        ],
        "facultyCount": 34,
        "placementRate": "97%",
        "established": 2018,
        "color": "var(--color-brand-primary)",
        "events": [
            "IoT Integration Sports Event",
            "IoT Integration Open Day",
            "IoT Integration Debate"
        ]
    },
    {
        "id": "cusat_gen_62",
        "name": "Institute of Water Resources",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Water Resources.",
        "position": [
            10.040528636860515,
            76.3316071524685
        ],
        "facultyCount": 10,
        "placementRate": "92%",
        "established": 2003,
        "color": "var(--text-muted)",
        "events": [
            "Water Resources Cultural Meet",
            "Water Resources Sports Event",
            "Water Resources Debate",
            "Water Resources Alumni Talk"
        ]
    },
    {
        "id": "cusat_gen_63",
        "name": "Department of Political Science",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Political Science.",
        "position": [
            10.05491344029327,
            76.33094459348959
        ],
        "facultyCount": 30,
        "placementRate": "62%",
        "established": 1982,
        "color": "#10b981",
        "events": [
            "Political Science Alumni Talk",
            "Political Science Symposium",
            "Political Science Debate"
        ]
    },
    {
        "id": "cusat_gen_64",
        "name": "Department of Communication",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Communication.",
        "position": [
            10.025776838611238,
            76.33962829973562
        ],
        "facultyCount": 33,
        "placementRate": "93%",
        "established": 1998,
        "color": "#f59e0b",
        "events": [
            "Communication Sports Event",
            "Communication Guest Lecture"
        ]
    },
    {
        "id": "cusat_gen_65",
        "name": "Department of Finance",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Finance.",
        "position": [
            10.042937056083531,
            76.31323639359802
        ],
        "facultyCount": 15,
        "placementRate": "61%",
        "established": 1986,
        "color": "#64748b",
        "events": [
            "Finance Cultural Meet"
        ]
    },
    {
        "id": "cusat_gen_66",
        "name": "Research Facility for Supply Chain",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Supply Chain.",
        "position": [
            10.038191226697654,
            76.31265995622914
        ],
        "facultyCount": 31,
        "placementRate": "77%",
        "established": 2016,
        "color": "#64748b",
        "events": [
            "Supply Chain Workshop",
            "Supply Chain Open Day",
            "Supply Chain Sports Event"
        ]
    },
    {
        "id": "cusat_gen_67",
        "name": "Advanced Lab for Quantum Computing",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Quantum Computing.",
        "position": [
            10.04728561889937,
            76.32748654559225
        ],
        "facultyCount": 9,
        "placementRate": "81%",
        "established": 1989,
        "color": "#10b981",
        "events": [
            "Quantum Computing Alumni Talk",
            "Quantum Computing Mock Interview"
        ]
    },
    {
        "id": "cusat_gen_68",
        "name": "Research Facility for Theatre",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Theatre.",
        "position": [
            10.028258426314059,
            76.31548342516878
        ],
        "facultyCount": 8,
        "placementRate": "98%",
        "established": 2011,
        "color": "#f59e0b",
        "events": [
            "Theatre Project Expo",
            "Theatre Conference",
            "Theatre Ideathon"
        ]
    },
    {
        "id": "cusat_gen_69",
        "name": "Advanced Lab for Architecture",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Architecture.",
        "position": [
            10.033141105839414,
            76.33775108388687
        ],
        "facultyCount": 9,
        "placementRate": "71%",
        "established": 2006,
        "color": "#64748b",
        "events": [
            "Architecture Workshop",
            "Architecture Alumni Talk",
            "Architecture Mock Interview"
        ]
    },
    {
        "id": "cusat_gen_70",
        "name": "Department of Electrical Engineering",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Electrical Engineering.",
        "position": [
            10.053832708415525,
            76.32044655509685
        ],
        "facultyCount": 15,
        "placementRate": "69%",
        "established": 1991,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Electrical Engineering Guest Lecture",
            "Electrical Engineering Exhibition"
        ]
    },
    {
        "id": "cusat_gen_71",
        "name": "Centre for Urban Planning",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Urban Planning.",
        "position": [
            10.036334473979485,
            76.31045191896924
        ],
        "facultyCount": 26,
        "placementRate": "81%",
        "established": 2004,
        "color": "#64748b",
        "events": [
            "Urban Planning Guest Lecture",
            "Urban Planning Exhibition"
        ]
    },
    {
        "id": "cusat_gen_72",
        "name": "School of Supply Chain",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Supply Chain.",
        "position": [
            10.028599885061857,
            76.33079906474968
        ],
        "facultyCount": 5,
        "placementRate": "67%",
        "established": 1995,
        "color": "#10b981",
        "events": [
            "Supply Chain Guest Lecture",
            "Supply Chain Workshop",
            "Supply Chain Codeathon"
        ]
    },
    {
        "id": "cusat_gen_73",
        "name": "Advanced Lab for Architecture",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Architecture.",
        "position": [
            10.048261688513092,
            76.3114996348736
        ],
        "facultyCount": 6,
        "placementRate": "68%",
        "established": 1999,
        "color": "var(--text-muted)",
        "events": [
            "Architecture Quiz",
            "Architecture Alumni Talk",
            "Architecture Tech Fest"
        ]
    },
    {
        "id": "cusat_gen_74",
        "name": "School of Urban Planning",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Urban Planning.",
        "position": [
            10.042535987635954,
            76.31266480288404
        ],
        "facultyCount": 22,
        "placementRate": "80%",
        "established": 2011,
        "color": "var(--color-brand-primary)",
        "events": [
            "Urban Planning Codeathon",
            "Urban Planning Cultural Meet",
            "Urban Planning Project Expo"
        ]
    },
    {
        "id": "cusat_gen_75",
        "name": "Advanced Lab for Marketing",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Marketing.",
        "position": [
            10.038259623151568,
            76.31597073551012
        ],
        "facultyCount": 12,
        "placementRate": "96%",
        "established": 1985,
        "color": "#f59e0b",
        "events": [
            "Marketing Conference",
            "Marketing Hackathon"
        ]
    },
    {
        "id": "cusat_gen_76",
        "name": "Department of Water Resources",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Water Resources.",
        "position": [
            10.052185526851416,
            76.31480506718054
        ],
        "facultyCount": 18,
        "placementRate": "62%",
        "established": 2008,
        "color": "#f59e0b",
        "events": [
            "Water Resources Panel Discussion"
        ]
    },
    {
        "id": "cusat_gen_77",
        "name": "Centre for Automobile Engineering",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Automobile Engineering.",
        "position": [
            10.046148368013306,
            76.33910017507048
        ],
        "facultyCount": 12,
        "placementRate": "82%",
        "established": 1990,
        "color": "#f59e0b",
        "events": [
            "Automobile Engineering Cultural Meet",
            "Automobile Engineering Open Day",
            "Automobile Engineering Tournament"
        ]
    },
    {
        "id": "cusat_gen_78",
        "name": "Advanced Lab for Artificial Intelligence",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Artificial Intelligence.",
        "position": [
            10.028241821202016,
            76.32688010260087
        ],
        "facultyCount": 13,
        "placementRate": "81%",
        "established": 2010,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Artificial Intelligence Cultural Meet",
            "Artificial Intelligence Alumni Talk"
        ]
    },
    {
        "id": "cusat_gen_79",
        "name": "School of Economics",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Economics.",
        "position": [
            10.03027747805828,
            76.33101734368365
        ],
        "facultyCount": 28,
        "placementRate": "74%",
        "established": 2006,
        "color": "#10b981",
        "events": [
            "Economics Exhibition"
        ]
    },
    {
        "id": "cusat_gen_80",
        "name": "Advanced Lab for Blockchain",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Blockchain.",
        "position": [
            10.037183821258502,
            76.32057268434299
        ],
        "facultyCount": 31,
        "placementRate": "87%",
        "established": 1987,
        "color": "#f59e0b",
        "events": [
            "Blockchain Open Day",
            "Blockchain Hackathon",
            "Blockchain Codeathon"
        ]
    },
    {
        "id": "cusat_gen_81",
        "name": "School of Energy Studies",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Energy Studies.",
        "position": [
            10.034371556059769,
            76.31663479580826
        ],
        "facultyCount": 13,
        "placementRate": "92%",
        "established": 2012,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Energy Studies Guest Lecture"
        ]
    },
    {
        "id": "cusat_gen_82",
        "name": "School of Smart Systems",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Smart Systems.",
        "position": [
            10.032227690541658,
            76.31470855567896
        ],
        "facultyCount": 20,
        "placementRate": "78%",
        "established": 1999,
        "color": "var(--text-muted)",
        "events": [
            "Smart Systems Guest Lecture",
            "Smart Systems Quiz"
        ]
    },
    {
        "id": "cusat_gen_83",
        "name": "Department of Oceanography",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Oceanography.",
        "position": [
            10.048643079999152,
            76.31007750194999
        ],
        "facultyCount": 14,
        "placementRate": "64%",
        "established": 2007,
        "color": "#64748b",
        "events": [
            "Oceanography Quiz",
            "Oceanography Sports Event"
        ]
    },
    {
        "id": "cusat_gen_84",
        "name": "Centre for Geography",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Geography.",
        "position": [
            10.052771508667984,
            76.32703171292793
        ],
        "facultyCount": 14,
        "placementRate": "73%",
        "established": 1995,
        "color": "var(--color-brand-primary)",
        "events": [
            "Geography Symposium",
            "Geography Symposium",
            "Geography Conference"
        ]
    },
    {
        "id": "cusat_gen_85",
        "name": "School of Media Studies",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Media Studies.",
        "position": [
            10.025737781967639,
            76.32504216844283
        ],
        "facultyCount": 13,
        "placementRate": "83%",
        "established": 2012,
        "color": "#10b981",
        "events": [
            "Media Studies Open Day",
            "Media Studies Open Day"
        ]
    },
    {
        "id": "cusat_gen_86",
        "name": "Department of Electrical Engineering",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Electrical Engineering.",
        "position": [
            10.038161200793576,
            76.3165600197881
        ],
        "facultyCount": 5,
        "placementRate": "75%",
        "established": 2019,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Electrical Engineering Mock Interview",
            "Electrical Engineering Ideathon"
        ]
    },
    {
        "id": "cusat_gen_87",
        "name": "Department of Music",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Music.",
        "position": [
            10.035213367518647,
            76.33640976018158
        ],
        "facultyCount": 16,
        "placementRate": "71%",
        "established": 1991,
        "color": "#10b981",
        "events": [
            "Music Project Expo",
            "Music Guest Lecture",
            "Music Alumni Talk",
            "Music Panel Discussion"
        ]
    },
    {
        "id": "cusat_gen_88",
        "name": "Research Facility for Music",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Music.",
        "position": [
            10.044966914115106,
            76.32299869446288
        ],
        "facultyCount": 13,
        "placementRate": "66%",
        "established": 2004,
        "color": "#10b981",
        "events": [
            "Music Debate",
            "Music Hackathon",
            "Music Career Fair"
        ]
    },
    {
        "id": "cusat_gen_89",
        "name": "Advanced Lab for Geography",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Geography.",
        "position": [
            10.035507120066274,
            76.33053853507245
        ],
        "facultyCount": 7,
        "placementRate": "83%",
        "established": 1988,
        "color": "var(--color-brand-primary)",
        "events": [
            "Geography Research Showcase",
            "Geography Panel Discussion"
        ]
    },
    {
        "id": "cusat_gen_90",
        "name": "Department of Supply Chain",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Supply Chain.",
        "position": [
            10.028742498386444,
            76.3393619269214
        ],
        "facultyCount": 28,
        "placementRate": "66%",
        "established": 1983,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Supply Chain Workshop",
            "Supply Chain Mock Interview"
        ]
    },
    {
        "id": "cusat_gen_91",
        "name": "Institute of Malayalam",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Malayalam.",
        "position": [
            10.051920554594526,
            76.33702357377302
        ],
        "facultyCount": 33,
        "placementRate": "67%",
        "established": 1996,
        "color": "#f59e0b",
        "events": [
            "Malayalam Project Expo",
            "Malayalam Alumni Talk"
        ]
    },
    {
        "id": "cusat_gen_92",
        "name": "Research Facility for Pharmacy",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Pharmacy.",
        "position": [
            10.028440299447153,
            76.32678121614873
        ],
        "facultyCount": 14,
        "placementRate": "64%",
        "established": 1986,
        "color": "#10b981",
        "events": [
            "Pharmacy Workshop",
            "Pharmacy Seminar"
        ]
    },
    {
        "id": "cusat_gen_93",
        "name": "Research Facility for Smart Systems",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Smart Systems.",
        "position": [
            10.0347549233092,
            76.31769882637184
        ],
        "facultyCount": 29,
        "placementRate": "69%",
        "established": 2018,
        "color": "#f59e0b",
        "events": [
            "Smart Systems Quiz",
            "Smart Systems Symposium",
            "Smart Systems Exhibition"
        ]
    },
    {
        "id": "cusat_gen_94",
        "name": "Department of Energy Studies",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Energy Studies.",
        "position": [
            10.05216833063915,
            76.33347906121361
        ],
        "facultyCount": 29,
        "placementRate": "84%",
        "established": 1993,
        "color": "var(--text-muted)",
        "events": [
            "Energy Studies Research Showcase"
        ]
    },
    {
        "id": "cusat_gen_95",
        "name": "Centre for Smart Systems",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Smart Systems.",
        "position": [
            10.046159004488452,
            76.32975903546473
        ],
        "facultyCount": 6,
        "placementRate": "66%",
        "established": 2015,
        "color": "#64748b",
        "events": [
            "Smart Systems Cultural Meet",
            "Smart Systems Tech Fest",
            "Smart Systems Guest Lecture"
        ]
    },
    {
        "id": "cusat_gen_96",
        "name": "Research Facility for Malayalam",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Malayalam.",
        "position": [
            10.0334570023496,
            76.33832975380344
        ],
        "facultyCount": 30,
        "placementRate": "90%",
        "established": 2013,
        "color": "#f59e0b",
        "events": [
            "Malayalam Open Day",
            "Malayalam Tech Fest",
            "Malayalam Open Day"
        ]
    },
    {
        "id": "cusat_gen_97",
        "name": "Department of Design",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Design.",
        "position": [
            10.037295361755499,
            76.33732206293966
        ],
        "facultyCount": 19,
        "placementRate": "66%",
        "established": 1982,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Design Hackathon"
        ]
    },
    {
        "id": "cusat_gen_98",
        "name": "Centre for Sociology",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Sociology.",
        "position": [
            10.043216406031279,
            76.33810306214616
        ],
        "facultyCount": 5,
        "placementRate": "63%",
        "established": 2007,
        "color": "#64748b",
        "events": [
            "Sociology Alumni Talk",
            "Sociology Mock Interview",
            "Sociology Tournament",
            "Sociology Cultural Meet"
        ]
    },
    {
        "id": "cusat_gen_99",
        "name": "Advanced Lab for Biomedical Engineering",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Biomedical Engineering.",
        "position": [
            10.041428477647706,
            76.33630342055797
        ],
        "facultyCount": 29,
        "placementRate": "91%",
        "established": 1997,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Biomedical Engineering Mock Interview",
            "Biomedical Engineering Guest Lecture"
        ]
    },
    {
        "id": "cusat_gen_100",
        "name": "Advanced Lab for Cyber Security",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Cyber Security.",
        "position": [
            10.040187975133186,
            76.3176630144736
        ],
        "facultyCount": 20,
        "placementRate": "81%",
        "established": 1991,
        "color": "#f59e0b",
        "events": [
            "Cyber Security Tournament",
            "Cyber Security Cultural Meet",
            "Cyber Security Debate",
            "Cyber Security Ideathon"
        ]
    },
    {
        "id": "cusat_gen_101",
        "name": "Centre for Entrepreneurship",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Entrepreneurship.",
        "position": [
            10.030467784036135,
            76.32335856934816
        ],
        "facultyCount": 33,
        "placementRate": "88%",
        "established": 2002,
        "color": "#f59e0b",
        "events": [
            "Entrepreneurship Exhibition",
            "Entrepreneurship Open Day"
        ]
    },
    {
        "id": "cusat_gen_102",
        "name": "Research Facility for Materials Science",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Materials Science.",
        "position": [
            10.036157996312804,
            76.33660394776874
        ],
        "facultyCount": 25,
        "placementRate": "88%",
        "established": 2014,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Materials Science Mock Interview"
        ]
    },
    {
        "id": "cusat_gen_103",
        "name": "Centre for Oceanography",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Oceanography.",
        "position": [
            10.032812369368571,
            76.31129761993772
        ],
        "facultyCount": 10,
        "placementRate": "82%",
        "established": 1989,
        "color": "#10b981",
        "events": [
            "Oceanography Hackathon"
        ]
    },
    {
        "id": "cusat_gen_104",
        "name": "Department of Robotics",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Robotics.",
        "position": [
            10.05349549014426,
            76.32010374503032
        ],
        "facultyCount": 27,
        "placementRate": "97%",
        "established": 2009,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Robotics Guest Lecture",
            "Robotics Ideathon"
        ]
    },
    {
        "id": "cusat_gen_105",
        "name": "School of Political Science",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Political Science.",
        "position": [
            10.042543726656843,
            76.32071361432185
        ],
        "facultyCount": 10,
        "placementRate": "63%",
        "established": 2002,
        "color": "var(--text-muted)",
        "events": [
            "Political Science Alumni Talk",
            "Political Science Symposium",
            "Political Science Panel Discussion"
        ]
    },
    {
        "id": "cusat_gen_106",
        "name": "Advanced Lab for Media Studies",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Media Studies.",
        "position": [
            10.051514928773049,
            76.33775071512554
        ],
        "facultyCount": 8,
        "placementRate": "71%",
        "established": 1999,
        "color": "var(--color-brand-primary)",
        "events": [
            "Media Studies Hackathon",
            "Media Studies Hackathon",
            "Media Studies Exhibition",
            "Media Studies Codeathon"
        ]
    },
    {
        "id": "cusat_gen_107",
        "name": "Advanced Lab for History",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in History.",
        "position": [
            10.031023534619825,
            76.31861385931987
        ],
        "facultyCount": 5,
        "placementRate": "80%",
        "established": 1995,
        "color": "#64748b",
        "events": [
            "History Research Showcase",
            "History Sports Event",
            "History Mock Interview",
            "History Alumni Talk"
        ]
    },
    {
        "id": "cusat_gen_108",
        "name": "Advanced Lab for Urban Planning",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Urban Planning.",
        "position": [
            10.02760184003633,
            76.33149168685568
        ],
        "facultyCount": 18,
        "placementRate": "76%",
        "established": 2006,
        "color": "#10b981",
        "events": [
            "Urban Planning Guest Lecture"
        ]
    },
    {
        "id": "cusat_gen_109",
        "name": "Department of Civil Engineering",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Civil Engineering.",
        "position": [
            10.028226441086565,
            76.33403443403773
        ],
        "facultyCount": 17,
        "placementRate": "64%",
        "established": 2018,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Civil Engineering Career Fair",
            "Civil Engineering Research Showcase"
        ]
    },
    {
        "id": "cusat_gen_110",
        "name": "Department of Psychology",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Psychology.",
        "position": [
            10.046773738886808,
            76.32227105092569
        ],
        "facultyCount": 17,
        "placementRate": "96%",
        "established": 2001,
        "color": "var(--color-brand-primary)",
        "events": [
            "Psychology Sports Event",
            "Psychology Career Fair",
            "Psychology Tech Fest",
            "Psychology Ideathon"
        ]
    },
    {
        "id": "cusat_gen_111",
        "name": "Institute of Communication",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Communication.",
        "position": [
            10.052250674541117,
            76.33339977226758
        ],
        "facultyCount": 8,
        "placementRate": "91%",
        "established": 2006,
        "color": "#10b981",
        "events": [
            "Communication Tournament"
        ]
    },
    {
        "id": "cusat_gen_112",
        "name": "Department of Electrical Engineering",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Electrical Engineering.",
        "position": [
            10.05306364877451,
            76.31158006356587
        ],
        "facultyCount": 30,
        "placementRate": "91%",
        "established": 2016,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Electrical Engineering Ideathon",
            "Electrical Engineering Workshop",
            "Electrical Engineering Debate",
            "Electrical Engineering Seminar"
        ]
    },
    {
        "id": "cusat_gen_113",
        "name": "Department of Electrical Engineering",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Electrical Engineering.",
        "position": [
            10.035438988128334,
            76.33872677350665
        ],
        "facultyCount": 6,
        "placementRate": "76%",
        "established": 1990,
        "color": "#64748b",
        "events": [
            "Electrical Engineering Ideathon",
            "Electrical Engineering Ideathon",
            "Electrical Engineering Exhibition",
            "Electrical Engineering Hackathon"
        ]
    },
    {
        "id": "cusat_gen_114",
        "name": "School of Finance",
        "category": "Engineering",
        "description": "Focuses on advanced studies and research in Finance.",
        "position": [
            10.028081330443275,
            76.31443610602179
        ],
        "facultyCount": 15,
        "placementRate": "80%",
        "established": 1987,
        "color": "var(--color-brand-secondary)",
        "events": [
            "Finance Sports Event",
            "Finance Mock Interview",
            "Finance Quiz"
        ]
    },
    {
        "id": "cusat_gen_115",
        "name": "Advanced Lab for Quantum Computing",
        "category": "Humanities",
        "description": "Focuses on advanced studies and research in Quantum Computing.",
        "position": [
            10.03976317367743,
            76.31154446325446
        ],
        "facultyCount": 19,
        "placementRate": "99%",
        "established": 1983,
        "color": "var(--color-brand-primary)",
        "events": [
            "Quantum Computing Seminar"
        ]
    },
    {
        "id": "cusat_gen_116",
        "name": "Research Facility for Finance",
        "category": "Admin",
        "description": "Focuses on advanced studies and research in Finance.",
        "position": [
            10.028373640595511,
            76.33401001004067
        ],
        "facultyCount": 18,
        "placementRate": "71%",
        "established": 1981,
        "color": "#64748b",
        "events": [
            "Finance Cultural Meet",
            "Finance Project Expo",
            "Finance Guest Lecture",
            "Finance Hackathon"
        ]
    },
    {
        "id": "cusat_gen_117",
        "name": "Research Facility for Blockchain",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Blockchain.",
        "position": [
            10.045570228673132,
            76.32926141330269
        ],
        "facultyCount": 5,
        "placementRate": "69%",
        "established": 1998,
        "color": "var(--text-muted)",
        "events": [
            "Blockchain Guest Lecture",
            "Blockchain Codeathon",
            "Blockchain Symposium",
            "Blockchain Seminar"
        ]
    },
    {
        "id": "cusat_gen_118",
        "name": "Institute of Blockchain",
        "category": "Facility",
        "description": "Focuses on advanced studies and research in Blockchain.",
        "position": [
            10.025382447498544,
            76.3213326796503
        ],
        "facultyCount": 12,
        "placementRate": "89%",
        "established": 1988,
        "color": "var(--text-muted)",
        "events": [
            "Blockchain Project Expo",
            "Blockchain Seminar",
            "Blockchain Ideathon"
        ]
    },
    {
        "id": "cusat_gen_119",
        "name": "Department of Oceanography",
        "category": "Science",
        "description": "Focuses on advanced studies and research in Oceanography.",
        "position": [
            10.030578223604174,
            76.32895925444481
        ],
        "facultyCount": 5,
        "placementRate": "71%",
        "established": 1985,
        "color": "var(--color-brand-tertiary)",
        "events": [
            "Oceanography Symposium",
            "Oceanography Tech Fest",
            "Oceanography Sports Event"
        ]
    },
    {
        "id": "cusat_gen_120",
        "name": "Research Facility for Sociology",
        "category": "Hostel",
        "description": "Focuses on advanced studies and research in Sociology.",
        "position": [
            10.02621458365185,
            76.31912028184803
        ],
        "facultyCount": 15,
        "placementRate": "79%",
        "established": 1984,
        "color": "#f59e0b",
        "events": [
            "Sociology Codeathon",
            "Sociology Research Showcase"
        ]
    },
    {
        "id": "cusat_gen_121",
        "name": "Institute of Supply Chain",
        "category": "Lab",
        "description": "Focuses on advanced studies and research in Supply Chain.",
        "position": [
            10.039073490892578,
            76.33728074127413
        ],
        "facultyCount": 25,
        "placementRate": "64%",
        "established": 2000,
        "color": "#10b981",
        "events": [
            "Supply Chain Project Expo",
            "Supply Chain Panel Discussion",
            "Supply Chain Guest Lecture",
            "Supply Chain Tech Fest"
        ]
    }
];

export const getInstitutionById = (id: string): Institution | undefined => {
    return institutions.find(inst => inst.id === id);
};
