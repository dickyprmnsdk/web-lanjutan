<?php

use App\Models\User;

test('user can register and receive a token with the user role', function () {
    $this->postJson('/api/register', [
        'name' => 'Budi Santoso',
        'email' => 'budi@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
        'role' => 'admin',
    ])
        ->assertCreated()
        ->assertJsonStructure(['message', 'token', 'user' => ['id', 'name', 'email', 'role']])
        ->assertJsonPath('user.role', 'user');

    $this->assertDatabaseHas('users', ['email' => 'budi@example.com', 'role' => 'user']);
});

test('registration validates input and rejects duplicate emails', function () {
    $existing = User::factory()->create();

    $this->postJson('/api/register', [
        'name' => 'Budi',
        'email' => $existing->email,
        'password' => 'pendek',
    ])->assertUnprocessable()->assertJsonValidationErrors(['email', 'password']);
});

test('user can login and receive a token', function () {
    $user = User::factory()->create(['password' => 'password123']);

    $this->postJson('/api/login', [
        'email' => $user->email,
        'password' => 'password123',
    ])
        ->assertOk()
        ->assertJsonStructure(['message', 'token', 'user' => ['id', 'name', 'email', 'role']]);
});

test('login fails with wrong credentials', function () {
    $user = User::factory()->create();

    $this->postJson('/api/login', [
        'email' => $user->email,
        'password' => 'salah-banget',
    ])->assertUnprocessable()->assertJsonValidationErrors('email');
});

test('protected endpoints reject requests without a token', function () {
    $this->getJson('/api/me')->assertUnauthorized();
    $this->postJson('/api/logout')->assertUnauthorized();
});

test('token can be used to read the current user and then revoked on logout', function () {
    $user = User::factory()->create(['password' => 'password123']);

    $token = $this->postJson('/api/login', [
        'email' => $user->email,
        'password' => 'password123',
    ])->json('token');

    $this->withToken($token)->getJson('/api/me')
        ->assertOk()
        ->assertJsonPath('data.email', $user->email);

    $this->withToken($token)->postJson('/api/logout')->assertOk();

    expect($user->tokens()->count())->toBe(0);
});
