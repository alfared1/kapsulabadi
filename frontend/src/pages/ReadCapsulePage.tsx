import { useGetCapsule } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Calendar, Lock } from 'lucide-react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function ReadCapsulePage() {
    const navigate = useNavigate();
    const { id: capsuleId } = useParams({ from: '/capsule/$id' });
    const { data: capsule, isLoading, isError } = useGetCapsule(BigInt(capsuleId));

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-3xl mx-auto">
                    <Skeleton className="h-10 w-40 mb-6" />
                    <Card>
                        <CardHeader>
                            <Skeleton className="h-8 w-3/4 mb-2" />
                            <Skeleton className="h-4 w-1/2" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-64 w-full" />
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    if (isError || !capsule) {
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
                    <Card className="text-center py-12">
                        <CardContent>
                            <h3 className="text-xl font-semibold mb-2">Kapsul Tidak Ditemukan</h3>
                            <p className="text-muted-foreground mb-6">
                                Kapsul yang Anda cari tidak ada atau Anda tidak memiliki akses.
                            </p>
                            <Button onClick={() => navigate({ to: '/' })}>
                                Kembali ke Brankas
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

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
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                                <CardTitle className="text-3xl mb-3">{capsule.title}</CardTitle>
                                <CardDescription className="flex items-center gap-2 text-base">
                                    <Calendar className="h-4 w-4" />
                                    Dikunci pada {format(new Date(Number(capsule.createdAt) / 1000000), 'dd MMMM yyyy, HH:mm', { locale: id })}
                                </CardDescription>
                            </div>
                            <div className="p-2 rounded-full bg-primary/10">
                                <Lock className="h-6 w-6 text-primary" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="prose prose-lg max-w-none dark:prose-invert">
                            <div className="whitespace-pre-wrap text-foreground leading-relaxed">
                                {capsule.content}
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-border">
                            <p className="text-sm text-muted-foreground">
                                Kapsul ini tersimpan secara permanen di blockchain Internet Computer dan tidak dapat diubah atau dihapus.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
