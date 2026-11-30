
<?php

$EM_CONF['allinoneaccessibility'] = [
    'title' => 'All in One Accessibility®',

    'description' => 'WCAG Website Accessibility widget improves TYPO3 website ADA compliance and browser experience for ADA, WCAG 2.1 & 2.2, Section 508, Australian DDA, European EAA EN 301 549, UK Equality Act (EA), Israeli Standard 5568, California Unruh, Ontario AODA, Canada ACA, German BITV, France RGAA, Brazilian Inclusion Law (LBI 13.146/2015), Spain UNE 139803:2012, JIS X 8341 (Japan), Italian Stanca Act and Switzerland DDA Standards.',

    'category' => 'plugin',
    'version' => '14.0.3',
    'state' => 'stable',
    'uploadfolder' => false,
    'clearcacheonload' => false,

    'author' => 'Skynet Technologies USA LLC',
    'author_email' => 'hello@skynetindia.info',
    'author_company' => 'Skynet Technologies USA LLC',

    'constraints' => [
        'depends' => [
            'typo3' => '13.0.0-14.9.99',
        ],
        'conflicts' => [],
        'suggests' => [],
    ],

    'autoload' => [
        'psr-4' => [
            'Skynettechnologies\\Allinoneaccessibility\\' => 'Classes/',
        ],
    ],
];
