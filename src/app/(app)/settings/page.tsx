'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/context/LocaleContext";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

function hexToHsl(hex: string): string | null {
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

    h = Math.round(h * 360);
    s = Math.round(s * 100);
    l = Math.round(l * 100);

    return `${h} ${s}% ${l}%`;
}


export default function SettingsPage() {
    const { t } = useLocale();
    const [mainColor, setMainColor] = useState("#29abe2");
    const [midColor, setMidColor] = useState("#f2a900");
    const [lowColor, setLowColor] = useState("#e5f6fd");

    useEffect(() => {
        const root = document.documentElement;
        const mainHsl = hexToHsl(localStorage.getItem('lms-theme-main') || '#29abe2');
        const midHsl = hexToHsl(localStorage.getItem('lms-theme-mid') || '#f2a900');
        const lowHsl = hexToHsl(localStorage.getItem('lms-theme-low') || '#e5f6fd');

        if(mainHsl) root.style.setProperty('--primary', mainHsl);
        if(midHsl) root.style.setProperty('--accent', midHsl);
        if(lowHsl) root.style.setProperty('--background', lowHsl);
        
        setMainColor(localStorage.getItem('lms-theme-main') || '#29abe2');
        setMidColor(localStorage.getItem('lms-theme-mid') || '#f2a900');
        setLowColor(localStorage.getItem('lms-theme-low') || '#e5f6fd');
    }, []);

    const handleColorChange = (color: string, type: 'main' | 'mid' | 'low') => {
        const root = document.documentElement;
        const hslColor = hexToHsl(color);
        if (!hslColor) return;

        if (type === 'main') {
            setMainColor(color);
            root.style.setProperty('--primary', hslColor);
            localStorage.setItem('lms-theme-main', color);
        } else if (type === 'mid') {
            setMidColor(color);
            root.style.setProperty('--accent', hslColor);
            localStorage.setItem('lms-theme-mid', color);
        } else {
            setLowColor(color);
            root.style.setProperty('--background', hslColor);
            localStorage.setItem('lms-theme-low', color);
        }
    };
    
    const resetColors = () => {
        const defaultMain = "#29abe2";
        const defaultMid = "#f2a900";
        const defaultLow = "#e5f6fd";

        handleColorChange(defaultMain, 'main');
        handleColorChange(defaultMid, 'mid');
        handleColorChange(defaultLow, 'low');
    }

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
             <Card>
                <CardHeader>
                    <CardTitle>Theme Customization</CardTitle>
                    <CardDescription>Choose your company's brand colors.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="main-color">Main Color (Primary)</Label>
                        <Input 
                            id="main-color" 
                            type="color" 
                            value={mainColor} 
                            onChange={(e) => handleColorChange(e.target.value, 'main')}
                            className="w-24 p-1"
                        />
                    </div>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="mid-color">Mid Color (Accent)</Label>
                        <Input 
                            id="mid-color" 
                            type="color" 
                            value={midColor} 
                            onChange={(e) => handleColorChange(e.target.value, 'mid')}
                            className="w-24 p-1"
                        />
                    </div>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="low-color">Low Color (Background)</Label>
                        <Input 
                            id="low-color" 
                            type="color" 
                            value={lowColor} 
                            onChange={(e) => handleColorChange(e.target.value, 'low')}
                            className="w-24 p-1"
                        />
                    </div>
                    <Button variant="outline" onClick={resetColors}>Reset to Defaults</Button>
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
