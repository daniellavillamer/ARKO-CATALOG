<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('collections', function (Blueprint $table) {
            $table->integer('collectionID', true);
            $table->integer('userID')->notNull();
            $table->dateTime('establishedDate')->notNull();
            $table->string('collectionName', 100)->notNull();
            $table->enum('type', ['Thematic', 'Educational', 'Featured', 'Archival'])->notNull();
            $table->text('description')->nullable();
            $table->text('notes')->nullable();
            $table->enum('status', ['Pending', 'Approved', 'Rejected', 'Published', 'Archived'])->notNull()->default('Pending');

            $table->foreign('userID')->references('userID')->on('users');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('collections');
    }
};
