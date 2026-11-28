import { Head, Link, router } from "@inertiajs/react";
import { Plus, Search } from "lucide-react";
import type { MouseEvent } from "react";
import { useState } from "react";
import DeleteUserButton from "@/components/delete-user-button";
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

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
};

interface Props {
    users: {
        data: User[];
        current_page: number;
        last_page: number;
        next_page_url: string | null;
        prev_page_url: string | null;
    };
    filters: {
        search: string | null;
    };
}

export default function Index({ users, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? "");

    const goToPage = (e: MouseEvent, url: string | null) => {
        e.preventDefault();

        if (url) {
            router.visit(url);
        }
    };

    return (
        <>
            <Head title="Users Management" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl font-semibold tracking-tight">
                            Daftar User
                        </CardTitle>
                        <CardDescription>
                            Kelola data pengguna aplikasi.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <div className="relative flex-1">
                                <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    className="h-10 rounded-md pl-9"
                                    placeholder="Cari user..."
                                    value={search}
                                    onChange={(e) => {
                                        const value = e.target.value;

                                        setSearch(value);

                                        router.get(
                                            "/users",
                                            { search: value },
                                            {
                                                preserveState: true,
                                                replace: true,
                                            },
                                        );
                                    }}
                                />
                            </div>

                            <Link href="/users/create">
                                <Button className="h-10 rounded-md px-4">
                                    <Plus />
                                    Tambah User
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
                                            Nama
                                        </TableHead>
                                        <TableHead className="text-center">
                                            Email
                                        </TableHead>
                                        <TableHead className="text-center">
                                            Role
                                        </TableHead>
                                        <TableHead className="text-center">
                                            Aksi
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {users.data.length === 0 && (
                                        <TableRow>
                                            <TableCell
                                                colSpan={5}
                                                className="py-8 text-center text-muted-foreground"
                                            >
                                                Tidak ada user ditemukan.
                                            </TableCell>
                                        </TableRow>
                                    )}

                                    {users.data.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="text-center">
                                                {user.id}
                                            </TableCell>
                                            <TableCell className="text-center font-medium">
                                                {user.name}
                                            </TableCell>
                                            <TableCell className="truncate text-center">
                                                {user.email}
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <Badge variant="secondary">
                                                    {user.role}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex justify-center gap-2">
                                                    <Link
                                                        href={`/users/${user.id}/edit`}
                                                    >
                                                        <Button className="h-9 rounded-md bg-amber-500 px-4 text-white hover:bg-amber-600">
                                                            Edit
                                                        </Button>
                                                    </Link>
                                                    {user.role !== "admin" && (
                                                        <DeleteUserButton
                                                            userId={user.id}
                                                        />
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>

                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Halaman {users.current_page} dari{" "}
                                {users.last_page}
                            </p>

                            <Pagination className="mx-0 w-auto">
                                <PaginationContent>
                                    <PaginationItem>
                                        <PaginationPrevious
                                            href={users.prev_page_url ?? "#"}
                                            aria-disabled={!users.prev_page_url}
                                            className={
                                                !users.prev_page_url
                                                    ? "pointer-events-none opacity-50"
                                                    : ""
                                            }
                                            onClick={(e) =>
                                                goToPage(e, users.prev_page_url)
                                            }
                                        />
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationNext
                                            href={users.next_page_url ?? "#"}
                                            aria-disabled={!users.next_page_url}
                                            className={
                                                !users.next_page_url
                                                    ? "pointer-events-none opacity-50"
                                                    : ""
                                            }
                                            onClick={(e) =>
                                                goToPage(e, users.next_page_url)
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
            title: "Users Management",
            href: "/users",
        },
    ],
};
