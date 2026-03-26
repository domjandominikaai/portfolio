<?php
// 1. CORS fejléc - Ez oldja meg a piros hibaüzenetedet!
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

// Ha a böngésző csak ellenőriz (Preflight), álljunk meg itt
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// 2. Beemeljük az adatbázis kapcsolatot
require_once 'db.php';

try {
    // 3. Lekérdezés: Projektek + Technológiák összefűzve egy mezőbe
    $query = "SELECT p.*, GROUP_CONCAT(t.name) as tech_list 
              FROM projects p
              LEFT JOIN project_technologies pt ON p.id = pt.project_id
              LEFT JOIN technologies t ON pt.tech_id = t.id
              GROUP BY p.id
              ORDER BY p.created_at DESC";

    $stmt = $conn->prepare($query);
    $stmt->execute();
    $projects = $stmt->fetchAll();

    // 4. Formázás: a technológiákat sztringből tömbbé alakítjuk az Angularnak
    foreach ($projects as &$p) {
        $p['technologies'] = $p['tech_list'] ? explode(',', $p['tech_list']) : [];
        unset($p['tech_list']); // Töröljük az eredeti összefűzött szöveget
    }

    // 5. Visszaküldés JSON-ként
    echo json_encode($projects);

} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}