<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'sku' => 'SKU-'.fake()->unique()->numerify('#####'),
            'name' => fake()->words(3, true),
            'category' => fake()->randomElement(['Makanan', 'Minuman', 'Elektronik', 'Pakaian', 'Peralatan']),
            'price' => fake()->numberBetween(5, 500) * 1000,
            'stock' => fake()->numberBetween(0, 200),
            'description' => fake()->sentence(),
        ];
    }
}
