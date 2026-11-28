<?php

use App\Models\Product;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->create());
});

test('guests are redirected from the product list', function () {
    auth()->logout();

    $this->get(route('products.index'))->assertRedirect(route('login'));
});

test('product list can be searched by name', function () {
    Product::factory()->create(['name' => 'Kopi Arabika']);
    Product::factory()->create(['name' => 'Teh Hijau']);

    $this->get(route('products.index', ['search' => 'Kopi']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/index')
            ->has('products.data', 1)
            ->where('products.data.0.name', 'Kopi Arabika'));
});

test('a product can be created', function () {
    $this->post(route('products.store'), [
        'sku' => 'SKU-GULA',
        'name' => 'Gula Pasir',
        'category' => 'Makanan',
        'price' => 15000,
        'stock' => 40,
        'description' => null,
    ])->assertRedirect(route('products.index'));

    $this->assertDatabaseHas('products', ['name' => 'Gula Pasir', 'price' => 15000]);
});

test('product creation validates required fields', function () {
    $this->post(route('products.store'), [])
        ->assertSessionHasErrors(['sku', 'name', 'category', 'price', 'stock']);
});

test('a product can be updated', function () {
    $product = Product::factory()->create();

    $this->put(route('products.update', $product), [
        'sku' => $product->sku,
        'name' => 'Nama Baru',
        'category' => 'Minuman',
        'price' => 20000,
        'stock' => 5,
        'description' => 'Deskripsi',
    ])->assertRedirect(route('products.index'));

    expect($product->refresh()->name)->toBe('Nama Baru');
});

test('a product can be deleted', function () {
    $product = Product::factory()->create();

    $this->delete(route('products.destroy', $product))
        ->assertRedirect(route('products.index'));

    $this->assertDatabaseMissing('products', ['id' => $product->id]);
});

test('product category must be one of the available categories', function () {
    $this->post(route('products.store'), [
        'sku' => 'SKU-X',
        'name' => 'Produk',
        'category' => 'Kategori Ngawur',
        'price' => 1000,
        'stock' => 1,
    ])->assertSessionHasErrors('category');
});
