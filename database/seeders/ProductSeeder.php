<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            ['sku' => 'MKN-001', 'name' => 'Indomie Goreng', 'category' => 'Makanan', 'price' => 3500, 'stock' => 200, 'description' => 'Mi instan goreng rasa original.'],
            ['sku' => 'MKN-002', 'name' => 'Beras Premium 5 Kg', 'category' => 'Makanan', 'price' => 72000, 'stock' => 50, 'description' => 'Beras pulen kualitas premium kemasan 5 kg.'],
            ['sku' => 'MKN-003', 'name' => 'Minyak Goreng 2 Liter', 'category' => 'Makanan', 'price' => 38000, 'stock' => 80, 'description' => 'Minyak goreng kelapa sawit kemasan 2 liter.'],
            ['sku' => 'MNM-001', 'name' => 'Teh Botol Sosro 450 ml', 'category' => 'Minuman', 'price' => 5000, 'stock' => 150, 'description' => 'Teh manis dalam kemasan botol.'],
            ['sku' => 'MNM-002', 'name' => 'Kopi Kapal Api 165 g', 'category' => 'Minuman', 'price' => 16000, 'stock' => 90, 'description' => 'Kopi bubuk hitam asli.'],
            ['sku' => 'MNM-003', 'name' => 'Air Mineral Aqua 600 ml', 'category' => 'Minuman', 'price' => 4000, 'stock' => 300, 'description' => 'Air mineral kemasan botol 600 ml.'],
            ['sku' => 'ELK-001', 'name' => 'Mouse Wireless Logitech', 'category' => 'Elektronik', 'price' => 125000, 'stock' => 25, 'description' => 'Mouse nirkabel dengan baterai tahan lama.'],
            ['sku' => 'ELK-002', 'name' => 'Keyboard Mekanik Rexus', 'category' => 'Elektronik', 'price' => 350000, 'stock' => 15, 'description' => 'Keyboard mekanik dengan lampu RGB.'],
            ['sku' => 'PKN-001', 'name' => 'Kaos Polos Cotton Combed', 'category' => 'Pakaian', 'price' => 65000, 'stock' => 60, 'description' => 'Kaos polos bahan cotton combed 30s.'],
            ['sku' => 'PRL-001', 'name' => 'Sapu Lantai Ijuk', 'category' => 'Peralatan', 'price' => 22000, 'stock' => 40, 'description' => 'Sapu lantai gagang kayu dengan ijuk tebal.'],
        ];

        foreach ($products as $product) {
            Product::updateOrCreate(['sku' => $product['sku']], $product);
        }
    }
}
