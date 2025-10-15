'use client';
import KYCForm from "@/components/kyc/KYCForm";
import { useLocale } from "@/context/LocaleContext";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function KYCPage() {
    const { t } = useLocale();
    return (
        <div className="max-w-4xl mx-auto">
            <Card className="mb-8 bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">{t('kycValidation')}</CardTitle>
                    <CardDescription>
                       {t('kyc_desc')}
                    </CardDescription>
                </CardHeader>
            </Card>
            <KYCForm />
        </div>
    )
}
