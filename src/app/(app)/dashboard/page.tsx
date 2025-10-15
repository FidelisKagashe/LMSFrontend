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
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Percent, Users, Banknote } from "lucide-react";
import { formatCurrency, recentActivities, dashboardStats } from '@/lib/data';
import { LoansOverTimeChart } from '@/components/dashboard/LoansOverTimeChart';
import { useLocale } from "@/context/LocaleContext";

export default function DashboardPage() {
  const { t } = useLocale();
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('totalLoans')}</CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardStats.totalLoans}</div>
            <p className="text-xs text-muted-foreground">
              +20.1% {t('from_last_month')}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('approvedAmount')}</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(dashboardStats.approvedAmount, t('locale_code'))}</div>
            <p className="text-xs text-muted-foreground">
              +180.1% {t('from_last_month')}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('repaymentRate')}</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardStats.repaymentRate}%</div>
            <p className="text-xs text-muted-foreground">
              +19% {t('from_last_month')}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('activeCustomers')}</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{dashboardStats.activeCustomers}</div>
            <p className="text-xs text-muted-foreground">
              +201 {t('since_last_hour')}
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>{t('loan_approvals_over_time')}</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <LoansOverTimeChart />
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>{t('recentActivity')}</CardTitle>
            <CardDescription>
              {t('recent_loan_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
                <TableBody>
                  {recentActivities.map((activity) => (
                    <TableRow key={activity.id}>
                      <TableCell>
                        <div className="font-medium">{activity.name}</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                          {activity.email}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">{formatCurrency(activity.amount, t('locale_code'))}</TableCell>
                       <TableCell className="text-right">
                        <Badge variant={'outline'} className={activity.status === 'Approved' ? 'bg-green-500/20 text-green-700 hover:bg-green-500/30 border-green-300' : 'bg-amber-500/20 text-amber-700 hover:bg-amber-500/30 border-amber-300'}>
                          {t(activity.status.toLowerCase())}
                        </Badge>
                       </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
