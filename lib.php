<?php
defined('MOODLE_INTERNAL') || die();

function local_revisionbar_before_http_headers() {
    global $PAGE, $USER;

    if (($PAGE->cm->modname == 'page') || ($PAGE->cm->modname === 'book')) {
        // // Pass user info to JS
        // $userinfo = [
        //     'id' => $USER->id,
        //     'fullname' => fullname($USER),
        //     'email' => $USER->email
        // ];
        // $js = 'window.revisionbarUser = ' . json_encode($userinfo) . ';';
        // $PAGE->requires->js_init_code($js, false);

        $params = [
            'pageid' => $PAGE->cm->id,
            'user' => [
                'id' => $USER->id,
                'fullname' => fullname($USER),
                'email' => $USER->email
            ]
        ];

        $PAGE->requires->js_call_amd('local_revisionbar/inject', 'init',[$params]);
        $PAGE->requires->css('/local/revisionbar/styles.css');
    }
}