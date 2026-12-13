<?php
declare(strict_types=1);

header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if (($_SERVER["REQUEST_METHOD"] ?? "") === "OPTIONS") {
    http_response_code(200);
    exit;
}

// Kredensial database: otomatis membaca environment variable (Railway/Hosting)
// lalu fallback ke default XAMPP lokal jika tidak tersedia.
$DB_HOST = getenv("MYSQLHOST") ?: (getenv("DB_HOST") ?: "localhost");
$DB_PORT = getenv("MYSQLPORT") ?: (getenv("DB_PORT") ?: "3306");
$DB_NAME = getenv("MYSQLDATABASE") ?: (getenv("DB_NAME") ?: "tk_alfauzan");
$DB_USER = getenv("MYSQLUSER") ?: (getenv("DB_USER") ?: "root");
$DB_PASS = getenv("MYSQLPASSWORD") !== false
    ? (string) getenv("MYSQLPASSWORD")
    : (getenv("DB_PASS") !== false ? (string) getenv("DB_PASS") : "");

const ALLOWED_TABLES = [
    "announcements",
    "beranda_hero",
    "beranda_highlights",
    "gallery_items",
    "ppdb_registrants",
    "ppdb_settings",
    "school_photos",
    "school_profile",
    "semester_topics",
    "site_theme",
    "teachers",
    "users",
];

function sendJson(array $data, int $statusCode = 200): void {
    http_response_code($statusCode);
    $json = json_encode($data, JSON_UNESCAPED_UNICODE);
    if ($json === false) {
        http_response_code(500);
        echo '{"ok":false,"message":"Gagal mengkodekan respons JSON."}';
        exit;
    }
    echo $json;
    exit;
}

function assertSafeIdentifier(string $identifier): string {
    if (!preg_match('/^[a-zA-Z0-9_]+$/', $identifier)) {
        throw new InvalidArgumentException("Identifier SQL tidak valid: {$identifier}");
    }
    return $identifier;
}

try {
    $dsn = sprintf(
        "mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4",
        $DB_HOST,
        $DB_PORT,
        $DB_NAME
    );

    $pdo = new PDO($dsn, $DB_USER, $DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
} catch (Throwable $e) {
    error_log("DB connection error: " . $e->getMessage());
    sendJson([
        "ok" => false,
        "message" => "Koneksi ke database {$DB_NAME} gagal. Periksa konfigurasi database / environment variables."
    ], 500);
}

// Tabel backup state terpadu sebagai jaring pengaman seluruh struktur JSON
$pdo->exec("
    CREATE TABLE IF NOT EXISTS `app_state_sync` (
        `id` INT UNSIGNED NOT NULL PRIMARY KEY,
        `state_json` LONGTEXT NOT NULL,
        `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
");

function getTableColumns(PDO $pdo, string $dbName, string $table): array {
    assertSafeIdentifier($table);
    $stmt = $pdo->prepare("
        SELECT COLUMN_NAME
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_SCHEMA = :db AND TABLE_NAME = :tbl
        ORDER BY ORDINAL_POSITION
    ");
    $stmt->execute([":db" => $dbName, ":tbl" => $table]);
    $cols = $stmt->fetchAll(PDO::FETCH_COLUMN) ?: [];
    return array_values(array_filter($cols, fn($c) => is_string($c) && preg_match('/^[a-zA-Z0-9_]+$/', $c)));
}

function replaceTableRows(PDO $pdo, string $dbName, string $table, array $rows): void {
    assertSafeIdentifier($table);
    $cols = getTableColumns($pdo, $dbName, $table);
    if (empty($cols)) {
        return;
    }

    $pdo->exec("DELETE FROM `{$table}`");
    if (empty($rows)) {
        return;
    }

    foreach ($rows as $row) {
        if (!is_array($row)) {
            continue;
        }
        $filtered = [];
        foreach ($cols as $col) {
            if ($col === "created_at" || $col === "updated_at") {
                continue;
            }
            if (array_key_exists($col, $row)) {
                $val = $row[$col];
                $filtered[$col] = is_array($val)
                    ? json_encode($val, JSON_UNESCAPED_UNICODE)
                    : $val;
            }
        }
        if (empty($filtered)) {
            continue;
        }

        $colNames = array_keys($filtered);
        $colSql = implode(", ", array_map(fn($c) => "`{$c}`", $colNames));
        $paramSql = implode(", ", array_map(fn($c) => ":{$c}", $colNames));

        $stmt = $pdo->prepare("INSERT INTO `{$table}` ({$colSql}) VALUES ({$paramSql})");
        $params = [];
        foreach ($filtered as $k => $v) {
            $params[":{$k}"] = $v;
        }
        $stmt->execute($params);
    }
}

function buildStateFromTables(array $rawTables): array {
    $state = [];

    // 1. Beranda & Hero & Slides
    $heroRow = $rawTables["beranda_hero"][0] ?? null;
    $heroBg = is_array($heroRow) ? (string) ($heroRow["hero_image"] ?? "") : "";
    $slides = [];
    if ($heroBg !== "") {
        $slides[] = [
            "id" => "hero-1",
            "caption" => $heroRow["title"] ?? "TK AL-FAUZAN",
            "image" => $heroBg,
            "fileName" => basename($heroBg),
        ];
    }

    $highlights = array_map(fn($h) => [
        "id" => $h["id"] ?? ("hl-" . uniqid()),
        "icon" => $h["icon"] ?? "🌟",
        "title" => $h["title"] ?? "",
        "desc" => $h["description"] ?? ($h["desc"] ?? ""),
    ], $rawTables["beranda_highlights"] ?? []);

    $announcements = array_map(fn($a) => [
        "id" => $a["id"] ?? ("ann-" . uniqid()),
        "date" => $a["announce_date"] ?? ($a["date"] ?? ""),
        "title" => $a["title"] ?? "",
        "desc" => $a["description"] ?? ($a["desc"] ?? ""),
    ], $rawTables["announcements"] ?? []);

    $state["beranda"] = [
        "badge" => $heroRow["badge"] ?? "Selamat Datang di Portal Edukasi",
        "title" => $heroRow["title"] ?? "Belajar Seru & Bermain Ceria di TK AL-FAUZAN",
        "subtitle" => $heroRow["subtitle"] ?? "",
        "heroBgImage" => $heroBg,
        "slides" => $slides,
        "highlights" => $highlights,
        "announcements" => $announcements,
    ];

    // 2. Semester 1 & Semester 2
    $sem1 = [];
    $sem2 = [];
    foreach ($rawTables["semester_topics"] ?? [] as $top) {
        $semVal = strtolower((string) ($top["semester"] ?? "1"));
        $subtopicsRaw = $top["subtopics"] ?? "[]";
        $subtopics = is_array($subtopicsRaw)
            ? $subtopicsRaw
            : (json_decode((string) $subtopicsRaw, true) ?: []);

        $mapped = [
            "id" => $top["id"] ?? ("sem-" . uniqid()),
            "week" => $top["week_label"] ?? ($top["week"] ?? ($top["theme_label"] ?? "Tema")),
            "title" => $top["title"] ?? "",
            "desc" => $top["description"] ?? ($top["desc"] ?? ""),
            "subtopics" => $subtopics,
            "goal" => $top["goal"] ?? "",
            "activity" => $top["activity"] ?? "",
            "badge" => $top["aspect_badge"] ?? ($top["badge"] ?? "Kurikulum"),
        ];

        if (str_contains($semVal, "2") || str_contains($semVal, "genap")) {
            $sem2[] = $mapped;
        } else {
            $sem1[] = $mapped;
        }
    }
    if (!empty($sem1)) {
        $state["semester1"] = $sem1;
    }
    if (!empty($sem2)) {
        $state["semester2"] = $sem2;
    }

    // 3. Profil Sekolah, Foto Sekolah, Guru & Maps
    $profRow = $rawTables["school_profile"][0] ?? null;
    if (is_array($profRow)) {
        $missionsRaw = $profRow["missions_json"] ?? ($profRow["missions"] ?? "[]");
        $missions = is_array($missionsRaw)
            ? $missionsRaw
            : (json_decode((string) $missionsRaw, true) ?: []);

        $mapsRaw = $profRow["maps_json"] ?? ($profRow["maps"] ?? null);
        $maps = is_array($mapsRaw)
            ? $mapsRaw
            : (json_decode((string) $mapsRaw, true) ?: []);

        $state["profil"] = [
            "schoolName" => $profRow["school_name"] ?? ($profRow["schoolName"] ?? "TK AL-FAUZAN"),
            "npsn" => $profRow["npsn"] ?? "",
            "accreditation" => $profRow["accreditation"] ?? "",
            "address" => $profRow["address"] ?? "",
            "phone" => $profRow["phone"] ?? "",
            "email" => $profRow["email"] ?? "",
            "history" => $profRow["history"] ?? "",
            "vision" => $profRow["vision"] ?? "",
            "missions" => $missions,
            "maps" => $maps,
            "photos" => array_map(fn($ph) => [
                "id" => $ph["id"] ?? ("pf-" . uniqid()),
                "caption" => $ph["caption"] ?? "",
                "url" => $ph["image_url"] ?? ($ph["url"] ?? ""),
                "fileName" => $ph["file_name"] ?? basename((string) ($ph["image_url"] ?? "")),
                "align" => $ph["align"] ?? "center",
                "posX" => (float) ($ph["pos_x"] ?? 0),
                "posY" => (float) ($ph["pos_y"] ?? 0),
                "zoom" => (float) ($ph["zoom"] ?? 1),
            ], $rawTables["school_photos"] ?? []),
            "teachers" => array_map(fn($t) => [
                "id" => $t["id"] ?? ("t-" . uniqid()),
                "name" => $t["name"] ?? "",
                "role" => $t["role"] ?? "",
                "avatar" => $t["avatar"] ?? "",
            ], $rawTables["teachers"] ?? []),
        ];
    }

    // 4. PPDB & Pendaftar
    $ppdbRow = $rawTables["ppdb_settings"][0] ?? null;
    $reqRaw = is_array($ppdbRow)
        ? ($ppdbRow["requirements_json"] ?? ($ppdbRow["requirements"] ?? "[]"))
        : "[]";
    $requirements = is_array($reqRaw)
        ? $reqRaw
        : (json_decode((string) $reqRaw, true) ?: []);

    $registrants = array_map(fn($r) => [
        "id" => $r["id"] ?? ("reg-" . uniqid()),
        "regCode" => $r["reg_code"] ?? ($r["regCode"] ?? ""),
        "submittedAt" => $r["submitted_at"] ?? ($r["submittedAt"] ?? ""),
        "childName" => $r["child_name"] ?? ($r["childName"] ?? ""),
        "birthDate" => $r["birth_date"] ?? ($r["birthDate"] ?? ""),
        "group" => $r["group_class"] ?? ($r["group"] ?? ""),
        "parentName" => $r["parent_name"] ?? ($r["parentName"] ?? ""),
        "phone" => $r["phone"] ?? "",
        "address" => $r["address"] ?? "",
        "paymentMethod" => $r["payment_method"] ?? ($r["paymentMethod"] ?? ""),
        "paymentAmount" => $r["payment_amount"] ?? ($r["paymentAmount"] ?? ""),
        "paymentNote" => $r["payment_note"] ?? ($r["paymentNote"] ?? ""),
        "proofImage" => $r["proof_image"] ?? ($r["proofImage"] ?? ""),
        "proofName" => $r["proof_name"] ?? ($r["proofName"] ?? basename((string) ($r["proof_image"] ?? ""))),
        "status" => $r["status"] ?? "Menunggu Verifikasi",
    ], $rawTables["ppdb_registrants"] ?? []);

    $state["ppdb"] = [
        "academicYear" => $ppdbRow["academic_year"] ?? "Tahun Ajaran 2026 / 2027",
        "status" => $ppdbRow["status_label"] ?? ($ppdbRow["status"] ?? "Pendaftaran Dibuka"),
        "quota" => $ppdbRow["quota"] ?? "",
        "ageReq" => $ppdbRow["age_req"] ?? "",
        "schedule" => $ppdbRow["schedule"] ?? "",
        "posterImage" => $ppdbRow["poster_image"] ?? ($ppdbRow["posterImage"] ?? ""),
        "requirements" => $requirements,
        "registrants" => $registrants,
    ];

    // 5. Galeri
    $state["galeri"] = array_map(fn($g) => [
        "id" => $g["id"] ?? ("gal-" . uniqid()),
        "title" => $g["title"] ?? "",
        "category" => $g["category"] ?? ($g["caption"] ?? "Dokumentasi"),
        "date" => $g["event_date"] ?? ($g["date"] ?? ""),
        "image" => $g["image_url"] ?? ($g["image"] ?? ""),
        "fileName" => $g["file_name"] ?? basename((string) ($g["image_url"] ?? "")),
        "align" => $g["align"] ?? "center",
        "posX" => (float) ($g["pos_x"] ?? 0),
        "posY" => (float) ($g["pos_y"] ?? 0),
        "zoom" => (float) ($g["zoom"] ?? 1),
    ], $rawTables["gallery_items"] ?? []);

    // 6. Tema Situs
    $themeRow = $rawTables["site_theme"][0] ?? null;
    if (is_array($themeRow)) {
        $state["theme"] = [
            "mode" => $themeRow["mode"] ?? "preset",
            "preset" => $themeRow["preset"] ?? "bg-theme-mint",
            "customImage" => $themeRow["custom_image"] ?? "",
        ];
    }

    return $state;
}

$method = $_SERVER["REQUEST_METHOD"] ?? "GET";

if ($method === "GET") {
    $stmt = $pdo->query("SELECT `state_json`, `updated_at` FROM `app_state_sync` WHERE `id` = 1 LIMIT 1");
    $syncRow = $stmt ? $stmt->fetch() : null;

    if ($syncRow && !empty($syncRow["state_json"])) {
        $decoded = json_decode((string) $syncRow["state_json"], true);
        if (is_array($decoded) && count($decoded) > 0) {
            if (isset($decoded["account"]) && is_array($decoded["account"])) {
                $decoded["account"]["isAdmin"] = false;
            }
            sendJson([
                "ok" => true,
                "source" => "app_state_sync",
                "state" => $decoded,
                "updated_at" => $syncRow["updated_at"],
            ]);
        }
    }

    $rawTables = [];
    foreach (ALLOWED_TABLES as $tbl) {
        $cols = getTableColumns($pdo, $DB_NAME, $tbl);
        if (!empty($cols)) {
            $q = $pdo->query("SELECT * FROM `{$tbl}`");
            $rawTables[$tbl] = $q ? $q->fetchAll() : [];
        }
    }

    sendJson([
        "ok" => true,
        "source" => "tables",
        "state" => buildStateFromTables($rawTables),
        "tables" => $rawTables,
    ]);
}

if ($method === "POST") {
    $raw = file_get_contents("php://input");
    if ($raw === false || trim($raw) === "") {
        sendJson(["ok" => false, "message" => "Data request kosong atau melebihi batas ukuran server."], 400);
    }

    $payload = json_decode($raw, true);
    if (!is_array($payload) || !isset($payload["state"]) || !is_array($payload["state"])) {
        sendJson(["ok" => false, "message" => "Payload JSON tidak valid."], 400);
    }

    $state = $payload["state"];
    if (isset($state["account"]) && is_array($state["account"])) {
        $state["account"]["isAdmin"] = false;
    }

    try {
        $pdo->beginTransaction();

        $encoded = json_encode($state, JSON_UNESCAPED_UNICODE);
        if ($encoded === false) {
            throw new RuntimeException("Gagal mengkodekan state JSON.");
        }

        $stmtSync = $pdo->prepare("
            INSERT INTO `app_state_sync` (`id`, `state_json`)
            VALUES (1, :state_json)
            ON DUPLICATE KEY UPDATE `state_json` = VALUES(`state_json`)
        ");
        $stmtSync->execute([":state_json" => $encoded]);

        // 1. Beranda Hero & Slides
        $b = is_array($state["beranda"] ?? null) ? $state["beranda"] : [];
        $heroImage = $b["heroBgImage"] ?? (
            (!empty($b["slides"]) && is_array($b["slides"])) ? ($b["slides"][0]["image"] ?? "") : ""
        );
        replaceTableRows($pdo, $DB_NAME, "beranda_hero", [[
            "id" => 1,
            "badge" => $b["badge"] ?? "",
            "title" => $b["title"] ?? "",
            "subtitle" => $b["subtitle"] ?? "",
            "hero_image" => $heroImage,
        ]]);

        // 2. Pengumuman
        if (isset($b["announcements"]) && is_array($b["announcements"])) {
            $rows = array_map(fn($a) => [
                "id" => $a["id"] ?? ("ann-" . uniqid()),
                "announce_date" => $a["date"] ?? "",
                "title" => $a["title"] ?? "",
                "description" => $a["desc"] ?? ($a["description"] ?? ""),
            ], $b["announcements"]);
            replaceTableRows($pdo, $DB_NAME, "announcements", $rows);
        }

        // 3. Keunggulan
        if (isset($b["highlights"]) && is_array($b["highlights"])) {
            $rows = array_map(fn($item) => [
                "id" => $item["id"] ?? ("hl-" . uniqid()),
                "icon" => $item["icon"] ?? "🌟",
                "title" => $item["title"] ?? "",
                "description" => $item["desc"] ?? ($item["description"] ?? ""),
            ], $b["highlights"]);
            replaceTableRows($pdo, $DB_NAME, "beranda_highlights", $rows);
        }

        // 4. Semester 1 & 2
        $hasSem1 = isset($state["semester1"]) && is_array($state["semester1"]);
        $hasSem2 = isset($state["semester2"]) && is_array($state["semester2"]);
        if ($hasSem1 || $hasSem2) {
            $semesterRows = [];
            foreach (["semester1" => 1, "semester2" => 2] as $sKey => $sNum) {
                if (!empty($state[$sKey]) && is_array($state[$sKey])) {
                    foreach ($state[$sKey] as $top) {
                        $semesterRows[] = [
                            "id" => $top["id"] ?? ("sem-" . uniqid()),
                            "semester" => $sNum,
                            "week_label" => $top["week"] ?? "",
                            "week" => $top["week"] ?? "",
                            "aspect_badge" => $top["badge"] ?? "",
                            "badge" => $top["badge"] ?? "",
                            "title" => $top["title"] ?? "",
                            "description" => $top["desc"] ?? ($top["description"] ?? ""),
                            "subtopics" => $top["subtopics"] ?? [],
                            "goal" => $top["goal"] ?? "",
                            "activity" => $top["activity"] ?? "",
                        ];
                    }
                }
            }
            replaceTableRows($pdo, $DB_NAME, "semester_topics", $semesterRows);
        }

        // 5. Profil Sekolah, Foto Sekolah & Guru
        if (!empty($state["profil"]) && is_array($state["profil"])) {
            $pr = $state["profil"];
            replaceTableRows($pdo, $DB_NAME, "school_profile", [[
                "id" => 1,
                "school_name" => $pr["schoolName"] ?? "TK AL-FAUZAN",
                "npsn" => $pr["npsn"] ?? "",
                "accreditation" => $pr["accreditation"] ?? "",
                "address" => $pr["address"] ?? "",
                "phone" => $pr["phone"] ?? "",
                "email" => $pr["email"] ?? "",
                "history" => $pr["history"] ?? "",
                "vision" => $pr["vision"] ?? "",
                "missions_json" => $pr["missions"] ?? [],
                "missions" => $pr["missions"] ?? [],
                "maps_json" => $pr["maps"] ?? [],
            ]]);

            if (isset($pr["photos"]) && is_array($pr["photos"])) {
                $photoRows = array_map(fn($ph) => [
                    "id" => $ph["id"] ?? ("pf-" . uniqid()),
                    "caption" => $ph["caption"] ?? "",
                    "image_url" => $ph["url"] ?? ($ph["image"] ?? ""),
                    "file_name" => $ph["fileName"] ?? "",
                    "align" => $ph["align"] ?? "center",
                    "pos_x" => $ph["posX"] ?? 0,
                    "pos_y" => $ph["posY"] ?? 0,
                    "zoom" => $ph["zoom"] ?? 1,
                ], $pr["photos"]);
                replaceTableRows($pdo, $DB_NAME, "school_photos", $photoRows);
            }

            if (isset($pr["teachers"]) && is_array($pr["teachers"])) {
                $teacherRows = array_map(fn($t) => [
                    "id" => $t["id"] ?? ("t-" . uniqid()),
                    "name" => $t["name"] ?? "",
                    "role" => $t["role"] ?? "",
                    "avatar" => $t["avatar"] ?? "",
                ], $pr["teachers"]);
                replaceTableRows($pdo, $DB_NAME, "teachers", $teacherRows);
            }
        }

        // 6. PPDB Settings & Registrants
        if (!empty($state["ppdb"]) && is_array($state["ppdb"])) {
            $pp = $state["ppdb"];
            replaceTableRows($pdo, $DB_NAME, "ppdb_settings", [[
                "id" => 1,
                "academic_year" => $pp["academicYear"] ?? "",
                "status_label" => $pp["status"] ?? "",
                "status" => $pp["status"] ?? "",
                "quota" => $pp["quota"] ?? "",
                "age_req" => $pp["ageReq"] ?? "",
                "schedule" => $pp["schedule"] ?? "",
                "poster_image" => $pp["posterImage"] ?? "",
                "requirements_json" => $pp["requirements"] ?? [],
            ]]);

            if (isset($pp["registrants"]) && is_array($pp["registrants"])) {
                $rows = array_map(fn($r) => [
                    "id" => $r["id"] ?? ("reg-" . uniqid()),
                    "reg_code" => $r["regCode"] ?? "",
                    "submitted_at" => $r["submittedAt"] ?? "",
                    "child_name" => $r["childName"] ?? "",
                    "birth_date" => $r["birthDate"] ?? "",
                    "group_class" => $r["group"] ?? ($r["groupClass"] ?? ""),
                    "parent_name" => $r["parentName"] ?? "",
                    "phone" => $r["phone"] ?? "",
                    "address" => $r["address"] ?? "",
                    "payment_method" => $r["paymentMethod"] ?? "",
                    "payment_amount" => $r["paymentAmount"] ?? "",
                    "payment_note" => $r["paymentNote"] ?? "",
                    "proof_image" => $r["proofImage"] ?? "",
                    "proof_name" => $r["proofName"] ?? "",
                    "status" => $r["status"] ?? "Menunggu Verifikasi",
                ], $pp["registrants"]);
                replaceTableRows($pdo, $DB_NAME, "ppdb_registrants", $rows);
            }
        }

        // 7. Galeri (mendukung key `galeri` maupun `gallery`)
        $galleryList = $state["galeri"] ?? ($state["gallery"] ?? null);
        if (is_array($galleryList)) {
            $rows = array_map(fn($g) => [
                "id" => $g["id"] ?? ("gal-" . uniqid()),
                "title" => $g["title"] ?? "",
                "category" => $g["category"] ?? "Dokumentasi",
                "caption" => $g["caption"] ?? ($g["desc"] ?? ""),
                "event_date" => $g["date"] ?? "",
                "image_url" => $g["image"] ?? ($g["url"] ?? ""),
                "file_name" => $g["fileName"] ?? "",
                "align" => $g["align"] ?? "center",
                "pos_x" => $g["posX"] ?? 0,
                "pos_y" => $g["posY"] ?? 0,
                "zoom" => $g["zoom"] ?? 1,
            ], $galleryList);
            replaceTableRows($pdo, $DB_NAME, "gallery_items", $rows);
        }

        // 8. Tema Situs
        if (!empty($state["theme"]) && is_array($state["theme"])) {
            $th = $state["theme"];
            replaceTableRows($pdo, $DB_NAME, "site_theme", [[
                "id" => 1,
                "mode" => $th["mode"] ?? "preset",
                "preset" => $th["preset"] ?? "bg-theme-mint",
                "custom_image" => $th["customImage"] ?? "",
            ]]);
        }

        $pdo->commit();
        sendJson([
            "ok" => true,
            "message" => "Semua perubahan berhasil disimpan ke database {$DB_NAME}.",
        ]);
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        error_log("api.php POST error: " . $e->getMessage());
        sendJson([
            "ok" => false,
            "message" => "Gagal menyimpan ke database. Silakan coba lagi.",
        ], 500);
    }
}

sendJson(["ok" => false, "message" => "Metode tidak didukung."], 405);