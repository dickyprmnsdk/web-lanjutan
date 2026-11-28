import { router } from "@inertiajs/react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { showErrorToast, showLoadingToast } from "@/hooks/use-flash-toast";

interface Props {
    userId: number;
}

export default function DeleteUserButton({ userId }: Props) {
    const handleDelete = () => {
        router.delete(`/users/${userId}`, {
            onStart: () => showLoadingToast("Menghapus user..."),
            onError: () => showErrorToast("Gagal menghapus user"),
        });
    };

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button className="h-9 rounded-md bg-red-600 px-4 text-white hover:bg-red-700">
                    Hapus
                </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
                    <AlertDialogDescription>
                        Apakah Anda yakin ingin menghapus user ini?
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel>Batal</AlertDialogCancel>
                    <AlertDialogAction
                        className="rounded-md bg-red-600 text-white hover:bg-red-700"
                        onClick={handleDelete}
                    >
                        Hapus
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
