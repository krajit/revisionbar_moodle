<?php
defined('MOODLE_INTERNAL') || die();

function local_revisionbar_before_http_headers() {
    global $PAGE;

    if ($PAGE->cm && $PAGE->cm->modname === 'book') {
        $PAGE->requires->js_call_amd('local_revisionbar/inject', 'init');
    }
}