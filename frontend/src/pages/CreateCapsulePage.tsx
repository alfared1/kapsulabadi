import { useState } from 'react';
import { useCreateCapsule } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowLeft, Lock, Loader2, CheckCircle2 } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';

export default function CreateCapsulePage() {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const createCapsule = useCreateCapsule();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim()) {
            toast.error('Judul tidak boleh kosong');
            return;
        }

        if (!content.trim()) {
            toast.error('Pesan tidak boleh kosong');
            return;
        }

        if (title.length > 100) {
            toast.error('Judul maksimal 100 karakter');
            return;
        }

        if (content.length > 1000) {
            toast.error('Pesan maksimal 1000 karakter');
            return;
        }

        try {
            await createCapsule.mutateAsync({ title: title.trim(), content: content.trim() });
            setShowSuccessModal(true);
        } catch (error) {
            toast.error('Gagal menyimpan kapsul. Silakan coba lagi.');
        }
    };

    const handleSuccessClose = () => {
        setShowSuccessModal(false);
        navigate({ to: '/' });
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-3xl mx-auto">
                <Button
                    variant="ghost"
                    onClick={() => navigate({ to: '/' })}
                    className="mb-6 gap-2"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Kembali ke Brankas
                </Button>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-3xl">Buat Kapsul Baru</CardTitle>
                        <CardDescription className="text-base">
                            Tulis pesan yang akan tersimpan selamanya di blockchain
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="title" className="text-base font-semibold">
                                    Judul Kapsul
                                </Label>
                                <Input
                                    id="title"
                                    placeholder="Berikan judul untuk kapsul Anda..."
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    maxLength={100}
                                    className="h-12 text-base"
                                    disabled={createCapsule.isPending}
                                />
                                <p className="text-sm text-muted-foreground">
                                    {title.length}/100 karakter
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="content" className="text-base font-semibold">
                                    Isi Pesan
                                </Label>
                                <Textarea
                                    id="content"
                                    placeholder="Tulis pesan Anda di sini... Ceritakan kenangan, harapan, atau pesan untuk masa depan."
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    maxLength={1000}
                                    rows={12}
                                    className="resize-none text-base"
                                    disabled={createCapsule.isPending}
                                />
                                <p className="text-sm text-muted-foreground">
                                    {content.length}/1000 karakter
                                </p>
                            </div>

                            <div className="bg-muted/50 border border-border rounded-lg p-4">
                                <p className="text-sm text-muted-foreground">
                                    <strong className="text-foreground">Catatan:</strong> Setelah dikunci, kapsul ini akan tersimpan secara permanen di blockchain dan tidak dapat diubah atau dihapus.
                                </p>
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                className="w-full h-14 text-lg font-semibold gap-2"
                                disabled={createCapsule.isPending || !title.trim() || !content.trim()}
                            >
                                {createCapsule.isPending ? (
                                    <>
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                        Mengunci Kapsul...
                                    </>
                                ) : (
                                    <>
                                        <Lock className="h-5 w-5" />
                                        Kunci Selamanya
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>

            <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <div className="flex justify-center mb-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <CheckCircle2 className="h-12 w-12 text-primary" />
                            </div>
                        </div>
                        <DialogTitle className="text-center text-2xl">Kapsul Berhasil Dikunci!</DialogTitle>
                        <DialogDescription className="text-center text-base">
                            Kapsul Anda telah tersimpan secara permanen di blockchain dan dapat diakses kapan saja.
                        </DialogDescription>
                    </DialogHeader>
                    <Button onClick={handleSuccessClose} size="lg" className="w-full font-semibold">
                        Lihat Brankas Saya
                    </Button>
                </DialogContent>
            </Dialog>
        </div>
    );
}
