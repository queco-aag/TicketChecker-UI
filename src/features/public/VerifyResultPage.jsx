import { useRef } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { Toast } from 'primereact/toast';
import { Divider } from 'primereact/divider';
import { usePublicI18n } from '../../shared/i18n/usePublicI18n';

const VerifyResultPage = () => {
  const { t } = usePublicI18n();
  const toast = useRef(null);
  const location = useLocation();
  const { numero } = useParams();
  const resultado = location.state?.resultado;

  if (!resultado) {
    return (
      <Card className="page-card" title={t('result.unavailable')}>
        <Toast ref={toast} />
        <p>{t('result.notFound')}</p>
        <Link to="/">
          <Button label={t('result.backHome')} icon="pi pi-home" />
        </Link>
      </Card>
    );
  }

  return (
    <div className="verify-result-page">
      <Toast ref={toast} />

      <Link to="/">
        <Button label={t('result.newCheck')} icon="pi pi-arrow-left" text className="mb-3" />
      </Link>

      <Card className="result-card">
        <div className="result-header">
          <h2>{t('result.title')}</h2>
          <Tag
            value={resultado.premiado ? t('result.winner') : t('result.noPrize')}
            severity={resultado.premiado ? 'success' : 'info'}
            className="result-tag"
          />
        </div>

        <div className="numero-display">
          <span className="numero-label">{t('result.number')}</span>
          <span className="numero-value">{numero}</span>
        </div>

        <Divider />

        <p className="result-message">
          {resultado.reclamado
            ? t('result.claimedMessage')
            : resultado.premiado
              ? t('result.winnerMessage')
              : t('result.noPrizeDetails')}
        </p>

        {resultado.premiado && resultado.premio && (
          <div className="premio-details">
            <h3>{t('result.prize')}</h3>

            {resultado.premio.urlFoto && (
              <div className="premio-image-container">
                <img
                  src={resultado.premio.urlFoto}
                  alt={resultado.premio.nombre}
                  className="premio-image"
                />
              </div>
            )}

            <div className="premio-info">
              <h4>{resultado.premio.nombre}</h4>
              <p>{resultado.premio.descripcion}</p>
            </div>

            <Divider />

            {!resultado.reclamado ? (
              <div className="claim-action">
                <p className="claim-prompt">
                  <i className="pi pi-info-circle" /> {t('result.claimPrompt')}
                </p>
                <Link to={`/reclamar/${numero}`}>
                  <Button
                    label={t('result.claimNow')}
                    icon="pi pi-gift"
                    className="p-button-success p-button-lg"
                    style={{ width: '100%' }}
                  />
                </Link>
              </div>
            ) : (
              <div className="already-claimed">
                <Tag
                  value={t('result.alreadyClaimed')}
                  severity="warning"
                  icon="pi pi-check-circle"
                  style={{ fontSize: '1rem', padding: '0.75rem 1rem' }}
                />
              </div>
            )}
          </div>
        )}

        {!resultado.premiado && (
          <div className="no-prize-info">
            <i className="pi pi-info-circle" style={{ fontSize: '2rem', color: '#6b7280' }} />
            <p>{t('result.noPrizeDetails')}</p>
            <Link to="/">
              <Button label={t('result.checkAnother')} icon="pi pi-search" outlined />
            </Link>
          </div>
        )}
      </Card>
    </div>
  );
};

export default VerifyResultPage;
