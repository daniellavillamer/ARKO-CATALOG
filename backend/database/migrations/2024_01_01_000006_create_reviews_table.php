<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reviews', function (Blueprint $table) {
            $table->integer('reviewID', true);
            $table->integer('itemID')->notNull();
            $table->integer('userID')->notNull();
            $table->enum('decision', ['Approved', 'Rejected', 'Returned'])->notNull();
            $table->text('feedback')->nullable();
            $table->dateTime('reviewedAt')->notNull()->default(\DB::raw('CURRENT_TIMESTAMP'));
            $table->integer('reviewCycle')->notNull()->default(1);

            $table->foreign('itemID')->references('itemID')->on('items')->onDelete('cascade');
            $table->foreign('userID')->references('userID')->on('users');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reviews');
    }
};
