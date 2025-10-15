'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { validateIdentityAction } from '@/lib/actions/kyc';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  isValidIdentity: null,
  reasoning: '',
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useLocale();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {t('validate')}
    </Button>
  );
}

export default function KYCForm() {
  const [state, formAction] = useFormState(validateIdentityAction, initialState);
  const { t } = useLocale();
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: state.error,
      })
    }
  }, [state.error, toast]);

  return (
    <div>
      <form action={formAction} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="nidaData">{t('nidaData')}</Label>
            <Textarea
              id="nidaData"
              name="nidaData"
              placeholder={t('nida_placeholder')}
              rows={8}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerProvidedData">{t('customerData')}</Label>
            <Textarea
              id="customerProvidedData"
              name="customerProvidedData"
              placeholder={t('customer_placeholder')}
              rows={8}
              required
            />
          </div>
        </div>
        <SubmitButton />
      </form>

      {state.isValidIdentity !== null && !state.error && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {t('validationResult')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="font-medium">{t('identityStatus')}:</span>
              <Badge variant={state.isValidIdentity ? 'default' : 'destructive'} className={`text-base ${state.isValidIdentity ? 'bg-green-600' : 'bg-red-600'}`}>
                {state.isValidIdentity ? <CheckCircle className="mr-2 h-4 w-4" /> : <XCircle className="mr-2 h-4 w-4" />}
                {state.isValidIdentity ? t('valid') : t('invalid')}
              </Badge>
            </div>
            <div>
              <h3 className="font-medium mb-2">{t('reasoning')}:</h3>
              <Alert variant="default" className="bg-muted/50">
                <AlertDescription className="whitespace-pre-wrap">
                  {state.reasoning}
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>
      )}

      {state.isValidIdentity === null && !state.error && (
          <Card className="mt-8 text-center">
              <CardContent className="p-8">
                  <p className="text-muted-foreground">{t('noResult')}</p>
              </CardContent>
          </Card>
      )}

    </div>
  );
}
