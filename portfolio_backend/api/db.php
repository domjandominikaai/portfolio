<?php
// Adatbázis adatok - Rackhoston általában localhost a host
$host = "localhost";
$db_name = "portfolio_db";
$username = "root"; 
$password = "root";

try {
    // Kapcsolódás PDO-val + UTF8 karakterkészlet beállítása
    $conn = new PDO("mysql:host=$host;dbname=$db_name;charset=utf8mb4", $username, $password);
    
    // Hibaüzenetek engedélyezése (fejlesztés alatt segít, élesben majd kikapcsoljuk)
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Alapértelmezett lekérdezési mód: Asszociatív tömb (kulcs-érték párok)
   $conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

} catch(PDOException $e) {
    // Ha hiba van, JSON formátumban küldjük vissza, hogy az Angular is értse
    header('Content-Type: application/json');
    echo json_encode(["error" => "Kapcsolódási hiba: " . $e->getMessage()]);
    exit;
}
?>