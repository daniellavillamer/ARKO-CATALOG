<?php
require __DIR__ . '/vendor/autoload.php';

$app = new Illuminate\Foundation\Application(__DIR__);

echo "Aliases defined:" . PHP_EOL;
$ref = new ReflectionClass($app);
$aliasesProp = $ref->getProperty('aliases');
$aliasesProp->setAccessible(true);
$aliases = $aliasesProp->getValue($app);

echo "config in aliases?: " . (isset($aliases['config']) ? 'yes' : 'no') . PHP_EOL;
if (isset($aliases['config'])) {
    echo "config alias -> " . $aliases['config'] . PHP_EOL;
}

echo "Illuminate\Config\Repository in aliases?: " . (isset($aliases['Illuminate\Config\Repository']) ? 'yes : ' . $aliases['Illuminate\Config\Repository'] : 'no') . PHP_EOL;

$bindingsProp = $ref->getProperty('bindings');
$bindingsProp->setAccessible(true);
$bindings = $bindingsProp->getValue($app);
echo "config in bindings?: " . (isset($bindings['config']) ? 'yes' : 'no') . PHP_EOL;

$instancesProp = $ref->getProperty('instances');
$instancesProp->setAccessible(true);
$instances = $instancesProp->getValue($app);
echo "config in instances?: " . (isset($instances['config']) ? 'yes' : 'no') . PHP_EOL;

echo PHP_EOL . "Testing make('config'):" . PHP_EOL;
try {
    $cfg = $app->make('config');
    echo "SUCCESS: " . get_class($cfg) . PHP_EOL;
} catch (Exception $e) {
    echo "FAILED: " . $e->getMessage() . PHP_EOL;
}
