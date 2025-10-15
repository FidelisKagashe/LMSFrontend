'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/context/LocaleContext";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

function hexToHsl(hex: string): { h: number, s: number, l: number } | null {
    if (!hex) return null;
    let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return null;

    let r = parseInt(result[1], 16);
    let g = parseInt(result[2], 16);
    let b = parseInt(result[3], 16);

    r /= 255; 
    g /= 255; 
    b /= 255;
    
    let max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max === min) {
        h = s = 0; // achromatic
    } else {
        let d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }

    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}


export default function SettingsPage() {
    const { t } = useLocale();
    const [primaryColor, setPrimaryColor] = useState("#29abe2");
    
    // Function to apply colors from a single primary hex
    const applyThemeColors = (hex: string) => {
        const root = document.documentElement.style;
        const hsl = hexToHsl(hex);
        if (!hsl) return;

        // Base primary color
        root.setProperty('--primary-h', `${hsl.h}`);
        root.setProperty('--primary-s', `${hsl.s}%`);
        root.setProperty('--primary-l', `${hsl.l}%`);

        // Generate and set other colors
        const backgroundL = hsl.l > 20 ? 96 : 98;
        const cardL = 100;
        const borderL = 90;
        
        root.setProperty('--background', `${hsl.h} ${hsl.s}% ${backgroundL}%`);
        root.setProperty('--card', `${hsl.h} ${hsl.s}% ${cardL}%`);
        root.setProperty('--border', `${hsl.h} 20% ${borderL}%`);
        root.setProperty('--input', `${hsl.h} 20% ${borderL}%`);

        // Accent color (triadic)
        root.setProperty('--accent-h', `${(hsl.h + 120) % 360}`);

        // Store only the primary color
        localStorage.setItem('lms-theme-primary', hex);
    };
    
    useEffect(() => {
        const savedColor = localStorage.getItem('lms-theme-primary') || '#29abe2';
        setPrimaryColor(savedColor);
        applyThemeColors(savedColor);
    }, []);

    const handleColorChange = (color: string) => {
        setPrimaryColor(color);
        applyThemeColors(color);
    };
    
    const resetColors = () => {
        const defaultPrimary = "#29abe2";
        handleColorChange(defaultPrimary);
    }

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
             <Card>
                <CardHeader>
                    <CardTitle>Theme Customization</CardTitle>
                    <CardDescription>Choose your company's main brand color. The rest of the theme will be generated automatically.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="main-color">Main Brand Color</Label>
                        <Input 
                            id="main-color" 
                            type="color" 
                            value={primaryColor} 
                            onChange={(e) => handleColorChange(e.target.value)}
                            className="w-24 p-1"
                        />
                    </div>
                    <Button variant="outline" onClick={resetColors}>Reset to Default</Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>{t('general_settings')}</CardTitle>
                    <CardDescription>{t('general_settings_desc')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label htmlFor="dark-mode" className="text-base">{t('dark_mode')}</Label>
                            <p className="text-sm text-muted-foreground">{t('dark_mode_desc')}</p>
                        </div>
                        <Switch id="dark-mode" disabled />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>{t('tenant_management')}</CardTitle>
                    <CardDescription>{t('tenant_management_desc')}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{t('admin_feature_desc')}</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>{t('role_based_access')}</CardTitle>
                    <CardDescription>{t('role_based_access_desc')}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{t('admin_feature_desc')}</p>
                </CardContent>
            </Card>
        </div>
    );
}
