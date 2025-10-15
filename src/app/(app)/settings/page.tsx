'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocale } from "@/context/LocaleContext";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
    const { t } = useLocale();

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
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
