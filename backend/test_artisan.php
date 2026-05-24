<?php
require __DIR__ . '/vendor/autoload.php';

try {
    $app = require __DIR__ . '/bootstrap/app.php';
    $kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
    
    echo "Before bootstrap..." . PHP_EOL;
    $kernel->bootstrap();
    echo "After bootstrap." . PHP_EOL;
    
    $exitCode = $kernel->call('package:discover');
    echo "Exit code: $exitCode" . PHP_EOL;
} catch (Throwable $e) {
    echo "ERROR: " . get_class($e) . ": " . $e->getMessage() . PHP_EOL;
    echo "File: " . $e->getFile() . ":" . $e->getLine() . PHP_EOL;
    echo "Trace:" . PHP_EOL;
    echo $e->getTraceAsString() . PHP_EOL;
    
    $prev = $e->getPrevious();
    if ($prev) {
        echo "PREVIOUS: " . get_class($prev) . ": " . $prev->getMessage() . PHP_EOL;
    }
}
