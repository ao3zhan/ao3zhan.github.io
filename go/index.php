<?php
// 在这里添加或修改不同产品的跳转链接。
$productLinks = [
    'ao3' => 'https://pan.quark.cn/s/a89e14268ace',
    // 'other-product' => 'https://example.com/',
];

$product = isset($_GET['p']) ? strtolower(trim((string) $_GET['p'])) : 'ao3';
$redirectUrl = $productLinks[$product] ?? $productLinks['ao3'];

header('Location: ' . $redirectUrl, true, 302);
exit;
