<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('items', function (Blueprint $table) {
            $table->integer('itemID', true);
            $table->integer('userID')->notNull();
            $table->enum('itemType', ['Artifact', 'Document'])->notNull();
            $table->string('title', 100)->notNull();
            $table->string('color', 50)->nullable();
            $table->string('texture', 100)->nullable();
            $table->decimal('height', 10, 2)->nullable();
            $table->decimal('width', 10, 2)->nullable();
            $table->decimal('length', 10, 2)->nullable();
            $table->dateTime('acquisitionDate')->notNull();
            $table->text('acquisitionSource')->nullable();
            $table->string('authorFirstName', 50)->nullable();
            $table->string('authorMiddleName', 50)->nullable();
            $table->string('authorLastName', 50)->nullable();
            $table->text('remarks')->nullable();
            $table->enum('currentStatus', ['Draft', 'Pending', 'Approved', 'Returned', 'Rejected', 'Archived'])->notNull()->default('Draft');
            $table->enum('accessLevel', ['Public', 'Member'])->notNull()->default('Public');
            $table->dateTime('dateCreated')->notNull()->default(\DB::raw('CURRENT_TIMESTAMP'));

            $table->foreign('userID')->references('userID')->on('users');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('items');
    }
};
