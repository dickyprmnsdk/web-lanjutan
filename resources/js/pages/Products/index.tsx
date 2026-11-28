import { Head, Link, router } from "@inertiajs/react";
import { Plus, Search } from "lucide-react";
import type { MouseEvent } from "react";
import { useState } from "react";
import DeleteProductButton from "@/components/delete-product-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

type Product = {
    id: number;
    sku: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    description: string | null;
};

interface Props {
    products: {
        data: Product[];
        current_page: number;
        last_page: number;
        next_page_url: string | null;
        prev_page_url: string | null;
    };
    filters: {
        search: string | null;
    };
}

const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value);

export default function Index({ products, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? "");

    const goToPage = (e: MouseEvent, url: string | null) => {
        e.preventDefault();

        if (url) {
            router.visit(url);
        }
    };

    return (
        <>
            <Head title="Products Management" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl font-semibold tracking-tight">
                            Daftar Product
                        </CardTitle>
                        <CardDescription>
                            Kelola data product aplikasi.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <div className="relative flex-1">
                                <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    className="h-10 rounded-md pl-9"
                                    placeholder="Cari nama atau SKU..."
                                    value={search}
                                    onChange={(e) => {
                                        const value = e.target.value;

                                        setSearch(value);

                                        router.get(
                                            "/products",
                                            { search: value },
                                            {
                                                preserveState: true,
                                                replace: true,
                                            },
                                        );
                                    }}
                                />
                            </div>

                            <Link href="/products/create">
                                <Button className="h-10 rounded-md px-4">
                                    <Plus />
                                    Tambah Product
                                </Button>
                            </Link>
                        </div>

                        <div className="rounded-md border">
                            <Table className="table-fixed">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-20 text-center">
                                            ID
                                        </TableHead>
                                        <TableHead className="text-center">
                                            SKU
                                        </TableHead>
                                        <TableHead className="text-center">
                                            Nama
                                        </TableHead>
                                        <TableHead className="text-center">
                                            Kategori
                                        </TableHead>
                                        <TableHead className="text-center">
                                            Harga
                                        </TableHead>
                                        <TableHead className="text-center">
                                            Stok
                                        </TableHead>
                                        <TableHead className="text-center">
                                            Aksi
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {products.data.length === 0 && (
                                        <TableRow>
                                            <TableCell
                                                colSpan={7}
                                                className="py-8 text-center text-muted-foreground"
                                            >
                                                Tidak ada product ditemukan.
                                            </TableCell>
                                        </TableRow>
                                    )}

                                    {products.data.map((product) => (
                                        <TableRow key={product.id}>
                                            <TableCell className="text-center">
                                                {product.id}
                                            </TableCell>
                                            <TableCell className="text-center">
                                                {product.sku}
                                            </TableCell>
                                            <TableCell className="truncate text-center font-medium">
                                                {product.name}
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <Badge variant="secondary">
                                                    {product.category}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-center">
                                                {formatRupiah(product.price)}
                                            </TableCell>
                                            <TableCell className="text-center">
                                                {product.stock}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex justify-center gap-2">
                                                    <Link
                                                        href={`/products/${product.id}/edit`}
                                                    >
                                                        <Button className="h-9 rounded-md bg-amber-500 px-4 text-white hover:bg-amber-600">
                                                            Edit
                                                        </Button>
                                                    </Link>
                                                    <DeleteProductButton
                                                        productId={product.id}
                                                    />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>

                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Halaman {products.current_page} dari{" "}
                                {products.last_page}
                            </p>

                            <Pagination className="mx-0 w-auto">
                                <PaginationContent>
                                    <PaginationItem>
                                        <PaginationPrevious
                                            href={products.prev_page_url ?? "#"}
                                            aria-disabled={
                                                !products.prev_page_url
                                            }
                                            className={
                                                !products.prev_page_url
                                                    ? "pointer-events-none opacity-50"
                                                    : ""
                                            }
                                            onClick={(e) =>
                                                goToPage(
                                                    e,
                                                    products.prev_page_url,
                                                )
                                            }
                                        />
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationNext
                                            href={products.next_page_url ?? "#"}
                                            aria-disabled={
                                                !products.next_page_url
                                            }
                                            className={
                                                !products.next_page_url
                                                    ? "pointer-events-none opacity-50"
                                                    : ""
                                            }
                                            onClick={(e) =>
                                                goToPage(
                                                    e,
                                                    products.next_page_url,
                                                )
                                            }
                                        />
                                    </PaginationItem>
                                </PaginationContent>
                            </Pagination>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: "Products Management",
            href: "/products",
        },
    ],
};
