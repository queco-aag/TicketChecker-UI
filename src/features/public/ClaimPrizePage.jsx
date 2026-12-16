import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { buildClaimFormData } from '../../shared/api/mappers';
import { ticketsAPI } from '../../shared/api/client';
import { usePublicI18n } from '../../shared/i18n/usePublicI18n';

const ClaimPrizePage = () => {
  const { t } = usePublicI18n();
  const { numero } = useParams();
  const navigate = useNavigate();
  const toast = useRef(null);

  const [form, setForm] = useState({
    nombre: '',
    contacto: '',
    codigoValidacion: '',
    direccionEnvio: '',
    comprobante: null
  });
  const [loading, setLoading] = useState(false);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.nombre.trim() || !form.contacto.trim()) {
      toast.current.show({
        severity: 'warn',
        summary: t('claim.requiredFields'),
        detail: t('claim.nameContactRequired'),
        life: 3000
      });
      return;
    }

    const codigoValidacion = form.codigoValidacion.trim();
    if (codigoValidacion.length < 5 || codigoValidacion.length > 12) {
      toast.current.show({
        severity: 'warn',
        summary: t('claim.requiredCode'),
        detail: t('claim.codeLength'),
        life: 3000
      });
      return;
    }

    setLoading(true);
    try {
      const payload = buildClaimFormData({
        ...form,
        codigoValidacion
      });
      await ticketsAPI.reclamar(numero, payload);
      toast.current.show({
        severity: 'success',
        summary: t('claim.sentTitle'),
        detail: t('claim.sentMessage'),
        life: 3000
      });
      setTimeout(() => navigate('/'), 800);
    } catch (error) {
      const errorMessage = error.message.toLocaleLowerCase();
      const detail = errorMessage.includes('código de validación no corresponde')
        ? t('claim.invalidCode')
        : errorMessage.includes('ya fue reclamado')
          ? t('claim.alreadyClaimed')
          : errorMessage.includes('no existe o no está premiado')
            ? t('claim.notFound')
            : t('claim.requestFailed');
      toast.current.show({
        severity: 'error',
        summary: t('claim.submitError'),
        detail,
        life: 4000
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="page-card" title={t('claim.title', { number: numero })} subTitle={t('claim.subtitle')}>
      <Toast ref={toast} />

      <form className="claim-form" onSubmit={handleSubmit}>
        <label>
          {t('claim.name')}
          <InputText value={form.nombre} onChange={(e) => updateField('nombre', e.target.value)} />
        </label>

        <label>
          {t('claim.contact')}
          <InputText value={form.contacto} onChange={(e) => updateField('contacto', e.target.value)} />
        </label>

        <label>
          {t('claim.validationCode')}
          <InputText
            value={form.codigoValidacion}
            onChange={(e) => updateField('codigoValidacion', e.target.value.toUpperCase())}
            required
            maxLength={12}
            autoComplete="off"
            placeholder={t('claim.codePlaceholder')}
          />
          <small>{t('claim.codeHint')}</small>
        </label>

        <label>
          {t('claim.address')}
          <InputTextarea
            rows={3}
            value={form.direccionEnvio}
            onChange={(e) => updateField('direccionEnvio', e.target.value)}
          />
        </label>

        <label>
          {t('claim.proof')}
          <input
            type="file"
            accept="image/*,.pdf"
            onChange={(event) => updateField('comprobante', event.target.files?.[0] || null)}
          />
        </label>

        <div className="form-actions">
          <Button type="button" label={t('claim.cancel')} outlined onClick={() => navigate('/')} />
          <Button type="submit" label={t('claim.submit')} icon="pi pi-send" loading={loading} />
        </div>
      </form>
    </Card>
  );
};

export default ClaimPrizePage;
