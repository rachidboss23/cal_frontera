<?php
// Recibe el formulario de cotización y lo envía a contacto@calfrontera.cl
// Responde JSON: {"ok":true} o {"ok":false}. Si falla, la web abre el correo del usuario (mailto) como respaldo.
header('Content-Type: application/json; charset=utf-8');

const DESTINO = 'contacto@calfrontera.cl';   // cuenta creada en cPanel
const REMITENTE = 'formulario@calfrontera.cl'; // no necesita existir, pero debe ser del mismo dominio

function fin($ok) { echo json_encode(['ok' => $ok]); exit; }
function linea($v, $max = 300) {
    $v = preg_replace('/[\r\n\t]+/', ' ', trim((string)$v));
    return mb_substr($v, 0, $max, 'UTF-8');
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); fin(false); }

// Anti-spam: campo trampa y tiempo mínimo desde que cargó la página
if (!empty($_POST['web'])) fin(true);                       // un bot lo llenó: fingimos éxito
if ((int)($_POST['ts'] ?? 0) < 2000) fin(true);             // enviado en menos de 2 s: bot

$nombre   = linea($_POST['nombre'] ?? '');
$telefono = linea($_POST['telefono'] ?? '', 40);
if ($nombre === '' || strlen(preg_replace('/\D/', '', $telefono)) < 8) { http_response_code(422); fin(false); }

$correo = linea($_POST['correo'] ?? '', 120);
if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) $correo = '';

$campos = [
    'Producto' => 'producto', 'Toneladas' => 'toneladas', 'Cultivo' => 'cultivo', 'Superficie' => 'superficie',
    'Fecha de entrega' => 'fecha', 'Comuna' => 'comuna', 'Región' => 'region', 'Análisis de suelo' => 'analisis',
    'Nombre' => 'nombre', 'Empresa' => 'empresa', 'Teléfono' => 'telefono', 'Correo' => 'correo',
];
$cuerpo = "Solicitud de cotización · Cal Frontera\n\n";
foreach ($campos as $titulo => $k) {
    $v = linea($_POST[$k] ?? '');
    if ($v !== '') $cuerpo .= "$titulo: $v\n";
}
$msg = trim(preg_replace('/[^\P{C}\n]+/u', '', (string)($_POST['mensaje'] ?? '')));
if ($msg !== '') $cuerpo .= 'Comentarios: ' . mb_substr($msg, 0, 2000, 'UTF-8') . "\n";
$cuerpo .= "\n— Enviado desde calfrontera.cl";

$asunto = '=?UTF-8?B?' . base64_encode('Cotización ' . linea($_POST['producto'] ?? 'web', 80)) . '?=';
$cab  = "From: Web Cal Frontera <" . REMITENTE . ">\r\n";
if ($correo !== '') $cab .= "Reply-To: $correo\r\n";
$cab .= "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";

fin(@mail(DESTINO, $asunto, $cuerpo, $cab, '-f' . REMITENTE));
