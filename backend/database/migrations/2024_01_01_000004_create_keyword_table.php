<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('keyword', function (Blueprint $table) {
            $table->integer('keywordID', true);
            $table->string('keywordName', 100)->notNull();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('keyword');
    }
};
