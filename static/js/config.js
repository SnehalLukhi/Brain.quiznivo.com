// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23371784599',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'quiznivo.com_reward',
        interstitial: 'quiznivo.com_inter',
        anchor: 'quiznivo.com_anchor', // sticks to the bottom of the screen
        bfg_top: 'quiznivo.com_d1',
        bfg_quiz_home: 'quiznivo.com_d2',
        bfg_quiz_start: 'quiznivo.com_d2',
        bfg_result: 'quiznivo.com_d3',
        bfg_content: 'quiznivo.com_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
