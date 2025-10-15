'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useLocale } from "@/context/LocaleContext";

export default function ApplicationsPage() {
    const { toast } = useToast();
    const { t } = useLocale();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        toast({
            title: t('application_submitted'),
            description: t('application_submitted_desc'),
        });
        (e.target as HTMLFormElement).reset();
    };

    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>{t('new_loan_application')}</CardTitle>
                    <CardDescription>{t('new_loan_application_desc')}</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="fullName">{t('full_name')}</Label>
                                <Input id="fullName" placeholder="Juma Hamisi" required />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="phone">{t('phone_number')}</Label>
                                <Input id="phone" placeholder="+255 712 345 678" required />
                            </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="loanProduct">{t('loan_product')}</Label>
                             <Select required>
                                <SelectTrigger>
                                    <SelectValue placeholder={t('select_product')} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="personal">{t('personal_loan')}</SelectItem>
                                    <SelectItem value="business">{t('business_loan')}</SelectItem>
                                    <SelectItem value="mortgage">{t('mortgage')}</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="amount">{t('loan_amount')} (TZS)</Label>
                            <Input id="amount" type="number" placeholder="5,000,000" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="purpose">{t('loan_purpose')}</Label>
                            <Textarea id="purpose" placeholder={t('loan_purpose_placeholder')} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="documents">{t('upload_documents')}</Label>
                            <Input id="documents" type="file" />
                             <p className="text-sm text-muted-foreground">{t('upload_docs_desc')}</p>
                        </div>

                        <Button type="submit" className="w-full md:w-auto">{t('submit_application')}</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
