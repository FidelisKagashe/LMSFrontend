'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { loans, formatCurrency, getRepaymentSchedule, getTransactionHistory } from "@/lib/data";
import { useLocale } from "@/context/LocaleContext";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
        case 'paid': return 'bg-green-500/20 text-green-700 hover:bg-green-500/30 border-green-300';
        case 'due': return 'bg-amber-500/20 text-amber-700 hover:bg-amber-500/30 border-amber-300';
        default: return 'secondary';
    }
}
const getTransactionStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
        case 'payment': return 'bg-green-500/20 text-green-700 hover:bg-green-500/30 border-green-300';
        case 'disbursement': return 'bg-blue-500/20 text-blue-700 hover:bg-blue-500/30 border-blue-300';
        default: return 'secondary';
    }
}


export default function LoanDetailPage({ params }: { params: { id: string } }) {
    const { t } = useLocale();
    const loan = loans.find(l => l.id === params.id);
    const repaymentSchedule = getRepaymentSchedule(params.id);
    const transactionHistory = getTransactionHistory(params.id);

    if (!loan) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <Link href="/loans" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4" />
                {t('back_to_loans')}
            </Link>

            {loan.status === 'Defaulted' && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Loan in Arrears</AlertTitle>
                    <AlertDescription>
                        This loan is in default. Please take appropriate action.
                    </AlertDescription>
                </Alert>
            )}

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
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Due Date</TableHead>
                                <TableHead className="text-right">Amount Due</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {repaymentSchedule.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.dueDate}</TableCell>
                                    <TableCell className="text-right">{formatCurrency(item.amount, t('locale_code'))}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={getStatusVariant(item.status)}>{item.status}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>{t('transaction_history')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactionHistory.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.date}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={getTransactionStatusVariant(item.type)}>{item.type}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{formatCurrency(item.amount, t('locale_code'))}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
