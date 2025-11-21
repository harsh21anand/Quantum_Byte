<?php
class CustomSessionHandler {
    private $db;

    public function __construct($pdo) {
        $this->db = $pdo;
    }

    public function startSession() {
        session_start();
    }

    public function setSession($key, $value) {
        $_SESSION[$key] = $value;
    }

    public function getSession($key) {
        return isset($_SESSION[$key]) ? $_SESSION[$key] : null;
    }

    public function isLoggedIn() {
        return isset($_SESSION['user_id']) && !empty($_SESSION['user_id']);
    }

    public function destroySession() {
        session_destroy();
        unset($_SESSION);
    }
}
?>