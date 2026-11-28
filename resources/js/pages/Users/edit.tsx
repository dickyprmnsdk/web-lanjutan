import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { showErrorToast, showLoadingToast } from '@/hooks/use-flash-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

interface Props {
    user: {
        id: number;
        name: string;
        email: string;
        role: string;
    };
}

export default function Edit({ user }: Props) {
    const { data, setData, put, processing, errors, reset } = useForm({
        name: user.name,
        email: user.email,
        password: '',
        role: user.role,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        put(`/users/${user.id}`, {
            onStart: () => showLoadingToast('Memperbarui user...'),
            onError: () => showErrorToast('Periksa kembali isian form'),
        });
    };

    return (
        <>
            <Head title="Edit User" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Card className="w-full">
                    <CardHeader className="flex flex-row items-center justify-between pb-0">
                        <CardTitle className="text-xl font-semibold tracking-tight">
                            Edit User
                        </CardTitle>
                        <Link href="/users">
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
                                <Label>Nama</Label>
                                <Input
                                    className="h-9 rounded-md"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                />
                                {errors.name && (
                                    <p className="text-sm text-red-600">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label>Email</Label>
                                <Input
                                    className="h-9 rounded-md"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                />
                                {errors.email && (
                                    <p className="text-sm text-red-600">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label>Password</Label>
                                <Input
                                    className="h-9 rounded-md"
                                    type="password"
                                    placeholder="Kosongkan jika tidak ingin mengubah password"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                />
                                {errors.password && (
                                    <p className="text-sm text-red-600">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label>Role</Label>
                                <Select
                                    value={data.role}
                                    onValueChange={(value) =>
                                        setData('role', value)
                                    }
                                >
                                    <SelectTrigger className="h-9! w-full rounded-md">
                                        <SelectValue placeholder="Pilih role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="admin">
                                            Admin
                                        </SelectItem>
                                        <SelectItem value="manager">
                                            Manager
                                        </SelectItem>
                                        <SelectItem value="user">
                                            User
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.role && (
                                    <p className="text-sm text-red-600">
                                        {errors.role}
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
            title: 'Users Management',
            href: '/users',
        },
        {
            title: 'Edit User',
            href: '#',
        },
    ],
};
