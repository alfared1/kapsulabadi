import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { LogOut, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useNavigate } from '@tanstack/react-router';

export default function Layout({ children }: { children: React.ReactNode }) {
    const { clear } = useInternetIdentity();
    const { theme, setTheme } = useTheme();
    const navigate = useNavigate();

    const handleLogout = () => {
        clear();
        navigate({ to: '/' });
    };

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <button 
                        onClick={() => navigate({ to: '/' })}
                        className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                    >
                        <img 
                            src="/assets/generated/kapsulabadi-logo-transparent.dim_200x200.png" 
                            alt="KapsulAbadi Logo" 
                            className="h-10 w-10"
                        />
                        <h1 className="text-2xl font-semibold text-primary">KapsulAbadi</h1>
                    </button>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </Button>
                        <Button
                            variant="outline"
                            onClick={handleLogout}
                            className="gap-2"
                        >
                            <LogOut className="h-4 w-4" />
                            Keluar
                        </Button>
                    </div>
                </div>
            </header>
            <main className="flex-1">
                {children}
            </main>
            <footer className="border-t border-border bg-muted/30 py-6 mt-12">
                <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                    © 2025. Dibuat dengan <span className="text-primary">♥</span> menggunakan{' '}
                    <a 
                        href="https://caffeine.ai" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                    >
                        caffeine.ai
                    </a>
                </div>
            </footer>
        </div>
    );
}
