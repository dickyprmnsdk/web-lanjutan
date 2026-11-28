import { router } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import type { FlashToast } from '@/types/ui';

export const REQUEST_TOAST_ID = 'request-toast';

/**
 * Menampilkan toast loading selama request berjalan. Toast ini akan
 * digantikan oleh toast hasil (sukses/gagal) yang memakai id yang sama.
 */
export function showLoadingToast(message: string): void {
    toast.loading(message, { id: REQUEST_TOAST_ID });
}

/**
 * Mengganti toast loading dengan toast error, dipakai saat validasi gagal.
 */
export function showErrorToast(message: string): void {
    toast.error(message, { id: REQUEST_TOAST_ID });
}

export function useFlashToast(): void {
    useEffect(() => {
        return router.on('flash', (event) => {
            const flash = (event as CustomEvent).detail?.flash;
            const data = flash?.toast as FlashToast | undefined;

            if (!data) {
                return;
            }

            toast[data.type](data.message, { id: REQUEST_TOAST_ID });
        });
    }, []);
}
