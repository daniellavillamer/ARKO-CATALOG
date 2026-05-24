<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->integer('userID', true);
            $table->integer('roleID')->notNull();
            $table->string('username', 50)->notNull();
            $table->string('email', 100)->notNull()->unique();
            $table->string('password', 255)->notNull();
            $table->string('firstName', 50)->notNull();
            $table->string('lastName', 50)->notNull();
            $table->boolean('activeStatus')->notNull()->default(true);
            $table->dateTime('createdAt')->notNull()->default(\DB::raw('CURRENT_TIMESTAMP'));
            $table->rememberToken();
            $table->timestamps();

            $table->foreign('roleID')->references('roleID')->on('roles');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
