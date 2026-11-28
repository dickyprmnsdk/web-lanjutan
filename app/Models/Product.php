<?php

namespace App\Models;

use Database\Factories\ProductFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $sku
 * @property string $name
 * @property string $category
 * @property int $price
 * @property int $stock
 * @property string|null $description
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['sku', 'name', 'category', 'price', 'stock', 'description'])]
class Product extends Model
{
    /**
     * Daftar kategori product yang tersedia.
     *
     * @var list<string>
     */
    public const CATEGORIES = ['Makanan', 'Minuman', 'Elektronik', 'Pakaian', 'Peralatan'];

    /** @use HasFactory<ProductFactory> */
    use HasFactory;
}
