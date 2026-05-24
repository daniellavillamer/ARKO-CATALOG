<?php
require __DIR__ . '/vendor/autoload.php';
$app = new Illuminate\Foundation\Application(__DIR__);
echo "Bound config: " . ($app->bound('config') ? 'yes' : 'no') . PHP_EOL;
echo "Has alias config: " . (isset($app['config']) ? 'yes' : 'no') . PHP_EOL;
try {
    $config = $app->make('config');
    echo "Config class: " . get_class($config) . PHP_EOL;
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . PHP_EOL;
}
echo "PHP version: " . PHP_VERSION . PHP_EOL;
echo "Laravel version: " . Illuminate\Foundation\Application::VERSION . PHP_EOL;
