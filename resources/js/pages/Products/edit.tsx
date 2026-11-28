import { Head, Link, useForm } from "@inertiajs/react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { showErrorToast, showLoadingToast } from "@/hooks/use-flash-toast";

interface Props {
    categories: string[];
    product: {
        id: number;
        sku: string;
        name: string;
        category: string;
        price: number;
        stock: number;
        description: string | null;
    };
}

export default function Edit({ product, categories }: Props) {
    const { data, setData, put, processing, errors, reset } = useForm({
        sku: product.sku,
        name: product.name,
        category: product.category,
        price: String(product.price),
        stock: String(product.stock),
        description: product.description ?? "",
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        put(`/products/${product.id}`, {
            onStart: () => showLoadingToast("Memperbarui product..."),
            onError: () => showErrorToast("Periksa kembali isian form"),
        });
    };

    return (
        <>
            <Head title="Edit Product" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Card className="w-full">
                    <CardHeader className="flex flex-row items-center justify-between pb-0">
                        <CardTitle className="text-xl font-semibold tracking-tight">
                            Edit Product
                        </CardTitle>
                        <Link href="/products">
                            <Button
                                className="h-10 rounded-md px-5"
                                type="button"
                                variant="outline"
                            >
                                Kembali
                            </Button>
                        </Link>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={submit} className="flex flex-col gap-5">
                            <div className="grid gap-2">
                                <Label>SKU</Label>
                                <Input
                                    className="h-9 rounded-md"
                                    value={data.sku}
                                    onChange={(e) =>
                                        setData("sku", e.target.value)
                                    }
                                />
                                {errors.sku && (
                                    <p className="text-sm text-red-600">
                                        {errors.sku}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label>Nama</Label>
                                <Input
                                    className="h-9 rounded-md"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                />
                                {errors.name && (
                                    <p className="text-sm text-red-600">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label>Kategori</Label>
                                <Select
                                    value={data.category}
                                    onValueChange={(value) =>
                                        setData("category", value)
                                    }
                                >
                                    <SelectTrigger className="h-9! w-full rounded-md">
                                        <SelectValue placeholder="Pilih kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((category) => (
                                            <SelectItem
                                                key={category}
                                                value={category}
                                            >
                                                {category}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.category && (
                                    <p className="text-sm text-red-600">
                                        {errors.category}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label>Harga (Rp)</Label>
                                <Input
                                    className="h-9 rounded-md"
                                    type="number"
                                    min={0}
                                    value={data.price}
                                    onChange={(e) =>
                                        setData("price", e.target.value)
                                    }
                                />
                                {errors.price && (
                                    <p className="text-sm text-red-600">
                                        {errors.price}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label>Stok</Label>
                                <Input
                                    className="h-9 rounded-md"
                                    type="number"
                                    min={0}
                                    value={data.stock}
                                    onChange={(e) =>
                                        setData("stock", e.target.value)
                                    }
                                />
                                {errors.stock && (
                                    <p className="text-sm text-red-600">
                                        {errors.stock}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label>Deskripsi</Label>
                                <textarea
                                    className="min-h-24 w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                                    value={data.description}
                                    onChange={(e) =>
                                        setData("description", e.target.value)
                                    }
                                />
                                {errors.description && (
                                    <p className="text-sm text-red-600">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                                <Button
                                    className="h-10 rounded-md px-5"
                                    disabled={processing}
                                    type="submit"
                                >
                                    Simpan
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="h-10 rounded-md px-5"
                                    onClick={() => reset()}
                                >
                                    Reset
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: "Products Management",
            href: "/products",
        },
        {
            title: "Edit Product",
            href: "#",
        },
    ],
};
