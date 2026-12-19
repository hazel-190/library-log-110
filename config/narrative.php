<?php

return [
    'base_url' => env('OPEN_LIBRARY_URL', 'https://openlibrary.org'),

    // Book lists change slowly, so 6 hours keeps the page fast without going stale.
    'cache_hours' => (int) env('OPEN_LIBRARY_CACHE_HOURS', 6),

    'per_page' => 8,
    'max_pages' => 5,

    'intro' => [
        'title' => 'Four eras, one shelf',
        'text' => 'Reading habits change with the centuries. Walk through four literary eras, from the lamp-lit novels of the 1700s to the books of the digital age, and keep a personal log of the ones you want to read, are reading, or have finished.',
    ],

    'chapters' => [
        'classics' => [
            'number' => 1,
            'title' => 'The Age of Classics',
            'years' => '1700-1899',
            'tagline' => 'When the novel became a household habit.',
            'intro' => 'Printing was cheap, literacy was spreading, and serialized stories were read aloud by the fire. These are the books that set the template for every novel after them.',
            'bridge' => 'Then machines, voyages and science began to leak into the stories.',
            'accent' => '#C9A24D',
            'query' => 'subject:classics AND first_publish_year:[1700 TO 1899]',
        ],
        'scifi' => [
            'number' => 2,
            'title' => 'The Rise of Imagination',
            'years' => '1800-1949',
            'tagline' => 'Writers start asking what if.',
            'intro' => 'Steam, electricity and war pushed authors to imagine futures, other worlds and the cost of progress. Science fiction was born here.',
            'bridge' => 'After the war, stories turned inward, to the mind and to society.',
            'accent' => '#5FA8A0',
            'query' => 'subject:"science fiction" AND first_publish_year:[1800 TO 1949]',
        ],
        'modern' => [
            'number' => 3,
            'title' => 'The Modern Mind',
            'years' => '1950-1999',
            'tagline' => 'Identity, memory and power take centre stage.',
            'intro' => 'Paperbacks reached everyone. Fiction questioned authority, explored identity and experimented with how a story can be told.',
            'bridge' => 'Then the internet arrived, and the reader changed again.',
            'accent' => '#C26B5A',
            'query' => 'subject:fiction AND first_publish_year:[1950 TO 1999]',
        ],
        'digital' => [
            'number' => 4,
            'title' => 'The Digital Page',
            'years' => '2000-2025',
            'tagline' => 'Fantasy and stories built for a connected world.',
            'intro' => 'E-readers, fandoms and book communities reshaped how books are found and shared. Fantasy dominates the shelves, and readers shape the bestseller list.',
            'bridge' => null,
            'accent' => '#8E86C9',
            'query' => 'subject:fantasy AND first_publish_year:[2000 TO 2025]',
        ],
    ],
];
