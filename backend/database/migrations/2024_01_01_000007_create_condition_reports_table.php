<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('condition_reports', function (Blueprint $table) {
            $table->integer('conditionID', true);
            $table->integer('itemID')->notNull();
            $table->integer('userID')->notNull();
            $table->string('status', 20)->notNull()->default('Pending');
            $table->text('notes')->nullable();
            $table->dateTime('reportDate')->notNull()->default(\DB::raw('CURRENT_TIMESTAMP'));
            $table->enum('observedDamages', ['Crack', 'Discoloration', 'Mold', 'Scratch', 'Tear', 'Other'])->notNull();
            $table->text('observedDamagesNotes')->nullable();
            $table->text('previousRepairs')->nullable();
            $table->string('imageUrl', 255)->nullable();

            $table->foreign('itemID')->references('itemID')->on('items')->onDelete('cascade');
            $table->foreign('userID')->references('userID')->on('users');
        });

        \DB::statement("ALTER TABLE condition_reports ADD CONSTRAINT condition_reports_status_check CHECK (status IN ('Pending','Verified','Returned','Finalized'))");
    }

    public function down(): void
    {
        Schema::dropIfExists('condition_reports');
    }
};
