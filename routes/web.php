<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Main Navigation Routes
|--------------------------------------------------------------------------
*/

Route::get('/', fn () => Inertia::render('home'))->name('home');

// IMPORTANT: Put the dynamic people route BEFORE the static about-us route
Route::get('/about-us/people/{slug}', function ($slug) {
    // Define all your members data
    $members = [
        'dr-p-harihara-murthy' => [
            'id' => 1,
            'name' => 'Dr. P. Harihara Murthy',
            'role' => 'President & Founder Member',
            'slug' => 'dr-p-harihara-murthy',
            'photo' => 'https://ui-avatars.com/api/?name=Dr.+P.+Harihara+Murthy&background=44916F&color=ffffff&size=400',
            'fallbackPhoto' => 'https://ui-avatars.com/api/?name=Dr.+P.+Harihara+Murthy&background=44916F&color=ffffff&size=400',
            'details' => [
                'qualification' => 'MBBS, MS (ENT)',
                'experience' => 'Nearly 4 decades',
                'specialization' => 'ENT Specialist, Head & Neck Surgeon, Integrated Medicine',
                'currentPositions' => [
                    'Owner - Surgical Clinic, Bengaluru',
                    'Consultant - Apollo Spectra Hospital, Bengaluru',
                    'Consultant - Trustwell Hospitals, Bengaluru'
                ],
                'achievements' => [
                    'Worked at Kidwai Memorial Institute of Oncology',
                    'Faculty at Devaraj Urs M College, Kolar',
                    'Pioneer and core faculty of International Integrated Oncology Training',
                    'Completed 4 cycles of training in India and Thailand under Medical Section of Goetheanum'
                ],
                'contributions' => 'Mentors young surgeons in ENT surgeries and trains doctors in Anthroposophic medicine',
                'email' => 'harihara@ams-india.org',
                'phone' => '+91 98765 43210',
                'location' => 'Bengaluru, India',
                'bio' => 'An ENT specialist and Head & Neck surgeon with nearly 4 decades of experience. He incorporates integrated medicine and traditional complementary medicines in the management of his patients. He is the pioneer and core faculty of the International Integrated Oncology training, a certificate course that completed 4 cycles in India and Thailand under the supervision of the Medical Section of Goetheanum, Dornach, Switzerland. Apart from mentoring young surgeons in ENT surgeries, he also trains doctors in Anthroposophic medicine.'
            ]
        ],
        'dr-deval-doshi' => [
            'id' => 2,
            'name' => 'Dr. Deval Doshi',
            'role' => 'Secretary',
            'slug' => 'dr-deval-doshi',
            'photo' => '/assets/images/faculty/Dr%20Deval,%20secretary%20of%20AMS.JPG',
            'fallbackPhoto' => 'https://ui-avatars.com/api/?name=Dr.+Deval+Doshi&background=44916F&color=ffffff&size=400',
            'details' => [
                'qualification' => 'M.B.,B.S (Mumbai), Family Physician',
                'certification' => 'Certified Anthroposophic Psychotherapist (IFAPA) 2024',
                'specialization' => 'Family Medicine, Anthroposophic Psychotherapy',
                'email' => 'deval@ams-india.org',
                'phone' => '+91 98765 43211',
                'location' => 'Mumbai, India',
                'bio' => 'Dr. Deval Doshi is a Family Physician from Mumbai who has expanded her practice to include Anthroposophic Psychotherapy. She received her certification from IFAPA in 2024 and is committed to bringing holistic mental health care to her patients.'
            ]
        ],
        'dr-karthiyayini-a' => [
            'id' => 3,
            'name' => 'Dr. Karthiyayini A',
            'role' => 'Joint Secretary',
            'slug' => 'dr-karthiyayini-a',
            'photo' => '/assets/images/faculty/Dr%20Karthiyayini%20A.jpg',
            'fallbackPhoto' => 'https://ui-avatars.com/api/?name=Dr.+Karthiyayini+A&background=44916F&color=ffffff&size=400',
            'details' => [
                'qualification' => 'MBBS, DNB, PGDN (Developmental Neurology)',
                'specialization' => 'Child Development, Developmental Neurology',
                'currentPositions' => [
                    'Consultant for Child Development at Sparrc Institute of Sports Medicine',
                    'Wellness Head for all Communities at Colombia Pacific Pvt Ltd',
                    'Guest Faculty teaching anatomy and physiology to Yoga students at KYM, Chennai',
                    'School Doctor at Tatva - Waldorf inspired school, Chennai',
                    'Visiting Consultant at Kreeya - Centre for exploration and learning (specialised education for neurodiverse children)',
                    'Visiting Consultant at Deep Roots - Waldorf inspired Kindergarten school'
                ],
                'email' => 'karthiyayini@ams-india.org',
                'phone' => '+91 98765 43212',
                'location' => 'Chennai, India',
                'bio' => 'Dr. Karthiyayini A is a dedicated child development specialist with expertise in developmental neurology. She works extensively with Waldorf-inspired educational institutions and specializes in supporting neurodiverse children.'
            ]
        ],
        'dr-sheeja-medhar' => [
            'id' => 4,
            'name' => 'Dr. Sheeja Medhar',
            'role' => 'Treasurer',
            'slug' => 'dr-sheeja-medhar',
            'photo' => '/assets/images/faculty/Dr%20Sheeja,%20Treasurer.jpg',
            'fallbackPhoto' => 'https://ui-avatars.com/api/?name=Dr.+Sheeja+Medhar&background=44916F&color=ffffff&size=400',
            'details' => [
                'qualification' => 'BHMS',
                'certification' => 'Certified Anthroposophic Physician (CH)',
                'specialization' => 'Integrated Health practitioner',
                'email' => 'sheeja@ams-india.org',
                'phone' => '+91 98765 43213',
                'location' => 'India',
                'bio' => 'Dr. Sheeja Medhar is a Certified Anthroposophic Physician with a background in Homeopathy. As an Integrated Health practitioner, she combines the wisdom of Anthroposophic Medicine with her homeopathic training to provide comprehensive, holistic healthcare.'
            ]
        ],
        'dr-sri-divya' => [
            'id' => 5,
            'name' => 'Dr. Sri Divya',
            'role' => 'Executive Member',
            'slug' => 'dr-sri-divya',
            'photo' => '/assets/images/faculty/divya.png',
            'fallbackPhoto' => 'https://ui-avatars.com/api/?name=Dr.+Sri+Divya&background=44916F&color=ffffff&size=400',
            'details' => [
                'qualification' => 'MBBS',
                'specialization' => 'Anthroposophic Medicine',
                'email' => 'sridivya@ams-india.org',
                'phone' => '+91 98765 43214',
                'location' => 'India',
                'bio' => 'Dr. Sri Divya is an active executive member of AMS India Chapter, contributing to the organization\'s growth and development.'
            ]
        ]
    ];
    
    // Check if member exists
    if (!isset($members[$slug])) {
        abort(404);
    }
    
    return Inertia::render('about/people/show', ['member' => $members[$slug]]);
})->name('people.show');

// Static about-us route
Route::get('/about-us', fn () => Inertia::render('about'))->name('about');

// Rest of your routes...
Route::get('/contact-us', fn () => Inertia::render('contact'))->name('contact');
Route::get('/gallery', fn () => Inertia::render('gallery'))->name('gallery');
Route::get('/membership', fn () => Inertia::render('membership'))->name('membership');
Route::get('/find-a-doctor', fn () => Inertia::render('find-doctor'))->name('find-doctor');

/*
|--------------------------------------------------------------------------
| Education Routes (New Structure)
|--------------------------------------------------------------------------
*/

Route::prefix('education')->name('education.')->group(function () {
    // IPMT Details
    Route::get('/ipmt', fn () => Inertia::render('education/ipmt'))
        ->name('ipmt');

    // Trainings
    Route::get('/training-of-physicians', fn () => Inertia::render('education/trainings/physicians'))
        ->name('training-physicians');
    
    Route::get('/art-therapy', fn () => Inertia::render('education/trainings/art-therapy'))
        ->name('art-therapy');
    
    Route::get('/spatial-dynamics', fn () => Inertia::render('education/trainings/spatial-dynamics'))
        ->name('spatial-dynamics');

    // Continuing Education
    Route::get('/reading-groups', fn () => Inertia::render('education/continuing-ed/reading-groups'))
        ->name('reading-groups');
    
    Route::get('/warmth-conclave', fn () => Inertia::render('education/continuing-ed/warmth-conclave'))
        ->name('warmth-conclave');
});

/*
|--------------------------------------------------------------------------
| Events Routes
|--------------------------------------------------------------------------
*/

Route::prefix('events')->name('event.')->group(function () {
    Route::get('/international-postgraduate-medical-training-2024', fn () => Inertia::render('events/ipmt-2024'))
        ->name('ipmt-2024');

    Route::get("/online-regional-conference-of-asia-pacific", fn () => Inertia::render("events/orcap"))
        ->name("orcap");

    Route::get("/ams-annual-retreat", fn () => Inertia::render("events/ams-ar"))
        ->name("ams-ar");

    Route::get("/home-care-nursing", fn () => Inertia::render("events/hcn"))
        ->name("hcn");

    Route::get("/training-of-physicians-in-anthroposophic-medicine", fn () => Inertia::render("events/tpam"))
        ->name("tpam");

    Route::get("/regional-conference-of-anthroposophic-medicine", fn () => Inertia::render("events/rcam"))
        ->name("rcam");

    Route::get("/one-health-asia-pacific-anthroposophic-conference", fn () => Inertia::render("events/oha-pac"))
        ->name("oha-pac");
});

/*
|--------------------------------------------------------------------------
| Faculty Routes
|--------------------------------------------------------------------------
*/

Route::prefix('faculty')->name('faculty.')->group(function () {
    Route::get("/ipmt", fn () => Inertia::render("faculty/ipmt"))
        ->name("ipmt");

    Route::get("/mentors", fn () => Inertia::render("faculty/mentors"))
        ->name("mentors");
});

/*
|--------------------------------------------------------------------------
| Footer & Policy Routes
|--------------------------------------------------------------------------
*/

Route::get('/anthroposophic-medicine', fn () => Inertia::render('medicine'))->name('medicine');
Route::get('/useful-links', fn () => Inertia::render('links'))->name('links');
Route::get('/terms-and-conditions', fn () => Inertia::render('terms'))->name('terms');
Route::get('/privacy-policy', fn () => Inertia::render('privacy'))->name('privacy');
Route::get('/refund-policy', fn () => Inertia::render('refund'))->name('refund');