
<?php

use TYPO3\CMS\Core\Utility\GeneralUtility;
use TYPO3\CMS\Core\Information\Typo3Version;

$typo3Version = GeneralUtility::makeInstance(Typo3Version::class);

if ($typo3Version->getMajorVersion() == 12) {
    $navigationComponent = '@typo3/backend/page-tree/page-tree-element';
} else {
    $navigationComponent = '@typo3/backend/tree/page-tree-element';
}

return [
    'Sntg_module' => [
        'labels' => 'LLL:EXT:allinoneaccessibility/Resources/Private/Language/BackendModule.xlf',
        'icon' => 'EXT:allinoneaccessibility/Resources/Public/Icons/module-allinoneaccessibility.svg',
        'iconIdentifier' => 'module-allinoneaccessibility',
        'navigationComponent' => $navigationComponent,
        'position' => ['after' => 'web'],
    ],

    'Sntg_AllinoneaccessibilityToolmodule' => [
        'parent' => 'Sntg_module',
        'position' => ['before' => 'top'],
        'access' => 'admin',
        'path' => '/module/allinoneaccessibility/AllinoneaccessibilityToolmodule',
        'icon' => 'EXT:allinoneaccessibility/Resources/Public/Icons/aio_app.svg',
        'labels' => 'LLL:EXT:allinoneaccessibility/Resources/Private/Language/locallang_whastappmodule.xlf',
        'navigationComponent' => $navigationComponent,
        'extensionName' => 'Allinoneaccessibility',
        'controllerActions' => [
            \Skynettechnologies\Allinoneaccessibility\Controller\ToolController::class => [
                'chatSettings',
            ],
        ],
    ],
];
