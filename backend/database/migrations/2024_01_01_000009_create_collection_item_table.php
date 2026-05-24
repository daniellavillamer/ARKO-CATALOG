<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('collection_item', function (Blueprint $table) {
            $table->integer('collectionID')->notNull();
            $table->integer('itemID')->notNull();
            $table->dateTime('dateAdded')->notNull()->default(\DB::raw('CURRENT_TIMESTAMP'));

            $table->primary(['collectionID', 'itemID']);
            $table->foreign('collectionID')->references('collectionID')->on('collections')->onDelete('cascade');
            $table->foreign('itemID')->references('itemID')->on('items')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('collection_item');
    }
};
