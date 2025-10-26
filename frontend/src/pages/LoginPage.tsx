import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock, Loader2 } from 'lucide-react';

export default function LoginPage() {
    const { login, isLoggingIn } = useInternetIdentity();

    return (
        <div className="min-h-screen flex flex-col">
            <div 
                className="relative flex-1 flex items-center justify-center bg-cover bg-center"
                style={{
                    backgroundImage: 'url(/assets/generated/hero-background.dim_1200x600.png)',
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80 backdrop-blur-sm" />
                
                <div className="relative z-10 container mx-auto px-4 py-12">
                    <div className="max-w-2xl mx-auto text-center mb-12">
                        <div className="flex justify-center mb-6">
                            <img 
                                src="/assets/generated/kapsulabadi-logo-transparent.dim_200x200.png" 
                                alt="KapsulAbadi Logo" 
                                className="h-24 w-24"
                            />
                        </div>
                        <h1 className="text-5xl md:text-6xl font-semibold text-white mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                            KapsulAbadi
                        </h1>
                        <p className="text-xl md:text-2xl text-white font-light drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]">
                            Simpan kenangan Anda selamanya di blockchain
                        </p>
                    </div>

                    <Card className="max-w-md mx-auto shadow-xl">
                        <CardHeader className="text-center">
                            <div className="flex justify-center mb-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Lock className="h-8 w-8 text-primary" />
                                </div>
                            </div>
                            <CardTitle className="text-2xl">Selamat Datang</CardTitle>
                            <CardDescription className="text-base">
                                Masuk untuk membuat dan mengakses kapsul waktu Anda
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button
                                onClick={login}
                                disabled={isLoggingIn}
                                className="w-full h-12 text-base font-semibold"
                                size="lg"
                            >
                                {isLoggingIn ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Menghubungkan...
                                    </>
                                ) : (
                                    'Masuk dengan Internet Identity'
                                )}
                            </Button>
                            <p className="text-xs text-muted-foreground text-center mt-4">
                                Aman, terdesentralisasi, dan tanpa kata sandi
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

