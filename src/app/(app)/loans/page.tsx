'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import Link from "next/link";
import { formatCurrency, loans } from '@/lib/data';
import { useLocale } from "@/context/LocaleContext";

const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
        case 'active': return 'bg-blue-500/20 text-blue-700 hover:bg-blue-500/30 border-blue-300';
        case 'pending': return 'bg-amber-500/20 text-amber-700 hover:bg-amber-500/30 border-amber-300';
        case 'paid off': return 'bg-green-500/20 text-green-700 hover:bg-green-500/30 border-green-300';
        case 'defaulted': return 'bg-red-500/20 text-red-700 hover:bg-red-500/30 border-red-300';
        default: return 'secondary';
    }
}

export default function LoansPage() {
    const { t } = useLocale();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('loans')}</CardTitle>
        <CardDescription>{t('loans_desc')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Loan ID</TableHead>
              <TableHead>{t('name')}</TableHead>
              <TableHead className="text-right">{t('amount')}</TableHead>
              <TableHead>{t('status')}</TableHead>
              <TableHead>{t('date')}</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loans.map((loan) => (
              <TableRow key={loan.id}>
                <TableCell className="font-medium">{loan.id}</TableCell>
                <TableCell>{loan.name}</TableCell>
                <TableCell className="text-right">{formatCurrency(loan.amount, t('locale_code'))}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={getStatusVariant(loan.status)}>
                    {t(loan.status.toLowerCase().replace(' ', '_'))}
                  </Badge>
                </TableCell>
                <TableCell>{loan.startDate}</TableCell>
                <TableCell className="text-right">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={`/loans/${loan.id}`}>
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">View Loan</span>
                        </Link>
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
