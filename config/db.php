<?php
$host = '127.0.0.1';           // or 'localhost'
$dbname = 'harsh_db';          // your database name
$username = 'root';            // your MySQL username
$password = 'harsh123';        // your custom MySQL password
$port = 3306;                  // default MySQL port

try {
    $pdo = new PDO(
        "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );

    // Optional: Debug message (can be removed in production)
    echo "Database connection successful!";
} catch(PDOException $e) {
    echo "Database connection failed: " . $e->getMessage();
}
?>
