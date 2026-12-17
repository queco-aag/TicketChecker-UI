import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { Toast } from 'primereact/toast';
import { ticketsAPI } from '../../shared/api/client';
import { mapVerificationResponse } from '../../shared/api/mappers';
import { usePublicI18n } from '../../shared/i18n/usePublicI18n';

const VerifyTicketPage = () => {
  const { t } = usePublicI18n();
  const toast = useRef(null);
  const [numero, setNumero] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState(null);

  const verificar = async () => {
    if (!numero.trim()) {
      toast.current.show({
        severity: 'warn',
        summary: t('verify.requiredData'),
        detail: t('verify.enterNumber'),
        life: 3000
      });
      return;
    }

    setLoading(true);
    setResultado(null);

    try {
      const { data } = await ticketsAPI.verificar(numero.trim());
      const mapped = mapVerificationResponse(data, numero.trim());
      setResultado(mapped);
    } catch {
      toast.current.show({
        severity: 'error',
        summary: t('verify.error'),
        detail: t('verify.verificationFailed'),
        life: 4000
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="page-card" title={t('verify.title')} subTitle={t('verify.subtitle')}>
      <Toast ref={toast} />

      <div className="form-grid">
        <InputText
          value={numero}
          onChange={(event) => setNumero(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && verificar()}
          placeholder={t('verify.numberPlaceholder')}
          disabled={loading}
        />
        <Button
          label={t('verify.check')}
          icon="pi pi-search"
          onClick={verificar}
          loading={loading}
        />
      </div>

      {resultado && (
        <section className="result-box">
          <div className="result-head">
            <h3>{t('result.ticketResult', { number: resultado.numero })}</h3>
            <Tag
              value={resultado.premiado ? 'Premiado' : 'No premiado'}
              severity={resultado.premiado ? 'success' : 'danger'}
            />
          </div>

          <p>
            {resultado.reclamado
              ? t('result.claimedMessage')
              : resultado.premiado
                ? t('result.winnerMessage')
                : t('result.noPrizeDetails')}
          </p>

          {resultado.premio && (
            <div className="reward-box">
              <h4>{resultado.premio.nombre}</h4>
              <p>{resultado.premio.descripcion}</p>
              {resultado.premio.urlFoto && (
                <img src={resultado.premio.urlFoto} alt={resultado.premio.nombre} className="reward-image" />
              )}
              {!resultado.reclamado ? (
                <Link to={`/reclamar/${resultado.numero}`}>
                <Button label={t('result.claimNow')} icon="pi pi-gift" className="p-button-success" />
                </Link>
              ) : (
                <Tag value={t('result.alreadyClaimed')} severity="warning" />
              )}
            </div>
          )}
        </section>
      )}
    </Card>
  );
};

export default VerifyTicketPage;
