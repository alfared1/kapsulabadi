import { useGetMyCapsules } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, Calendar, FileText } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function DashboardPage() {
    const navigate = useNavigate();
    const { data: capsules, isLoading } = useGetMyCapsules();

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-4xl font-semibold text-foreground mb-2">Brankas Saya</h1>
                        <p className="text-muted-foreground text-lg">
                            Kapsul waktu pribadi Anda yang tersimpan selamanya
                        </p>
                    </div>
                    <Button
                        onClick={() => navigate({ to: '/create' })}
                        size="lg"
                        className="gap-2 font-semibold"
                    >
                        <Plus className="h-5 w-5" />
                        Buat Kapsul Baru
                    </Button>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <Card key={i}>
                                <CardHeader>
                                    <Skeleton className="h-6 w-3/4 mb-2" />
                                    <Skeleton className="h-4 w-1/2" />
                                </CardHeader>
                                <CardContent>
                                    <Skeleton className="h-10 w-full" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : capsules && capsules.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {capsules.map((capsule) => (
                            <Card 
                                key={capsule.id.toString()} 
                                className="hover:shadow-lg transition-shadow cursor-pointer group"
                                onClick={() => navigate({ to: '/capsule/$id', params: { id: capsule.id.toString() } })}
                            >
                                <CardHeader>
                                    <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                                        {capsule.title}
                                    </CardTitle>
                                    <CardDescription className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4" />
                                        {format(new Date(Number(capsule.createdAt) / 1000000), 'dd MMMM yyyy', { locale: id })}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button variant="outline" className="w-full gap-2">
                                        <FileText className="h-4 w-4" />
                                        Baca Kapsul
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card className="text-center py-12">
                        <CardContent>
                            <div className="flex justify-center mb-4">
                                <div className="p-4 rounded-full bg-muted">
                                    <FileText className="h-12 w-12 text-muted-foreground" />
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Belum Ada Kapsul</h3>
                            <p className="text-muted-foreground mb-6">
                                Mulai simpan kenangan Anda dengan membuat kapsul pertama
                            </p>
                            <Button
                                onClick={() => navigate({ to: '/create' })}
                                size="lg"
                                className="gap-2 font-semibold"
                            >
                                <Plus className="h-5 w-5" />
                                Buat Kapsul Pertama
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
