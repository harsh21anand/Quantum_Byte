<?php
require_once 'session_handler.php';

// Database connection
$pdo = new PDO("mysql:host=localhost;dbname=ans_tech", "root", "");
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Initialize session handler
$session = new CustomSessionHandler($pdo);
$session->startSession();
?>