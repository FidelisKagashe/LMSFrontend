'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { loans, formatCurrency } from "@/lib/data";
import { useLocale } from "@/context/LocaleContext";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LoanDetailPage({ params }: { params: { id: string } }) {
    const { t } = useLocale();
    const loan = loans.find(l => l.id === params.id);

    if (!loan) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <Link href="/loans" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4" />
                {t('back_to_loans')}
            </Link>
            <Card>
                <CardHeader>
                    <CardTitle>Loan Details - {loan.id}</CardTitle>
                    <CardDescription>
                        {t('loan_details_for')} {loan.name}
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div className="flex flex-col">
                        <span className="text-sm text-muted-foreground">{t('amount')}</span>
                        <span className="font-semibold">{formatCurrency(loan.amount, t('locale_code'))}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm text-muted-foreground">{t('interest_rate')}</span>
                        <span className="font-semibold">{loan.interest}%</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm text-muted-foreground">{t('term')}</span>
                        <span className="font-semibold">{loan.term}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm text-muted-foreground">{t('status')}</span>
                        <span className="font-semibold">{t(loan.status.toLowerCase().replace(' ', '_'))}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm text-muted-foreground">{t('start_date')}</span>
                        <span className="font-semibold">{loan.startDate}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm text-muted-foreground">{t('end_date')}</span>
                        <span className="font-semibold">{loan.endDate}</span>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>{t('repayment_schedule')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{t('feature_coming_soon')}</p>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>{t('transaction_history')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{t('feature_coming_soon')}</p>
                </CardContent>
            </Card>
        </div>
    )
}
