<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('item_keyword', function (Blueprint $table) {
            $table->integer('keywordID')->notNull();
            $table->integer('itemID')->notNull();

            $table->primary(['keywordID', 'itemID']);
            $table->foreign('keywordID')->references('keywordID')->on('keyword')->onDelete('cascade');
            $table->foreign('itemID')->references('itemID')->on('items')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('item_keyword');
    }
};
