import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Password } from 'primereact/password';
import { Toast } from 'primereact/toast';
import { Divider } from 'primereact/divider';
import { PublicLanguageSelector } from '../../shared/i18n/PublicI18n';
import { ticketsAPI, authAPI, publicConfigAPI, publicPrizesAPI } from '../../shared/api/client';
import { saveSession } from '../../shared/auth/authStorage';
import { usePublicI18n } from '../../shared/i18n/usePublicI18n';
import papeletaImage from '../../assets/papeleta.jpeg';
import aspadifLogo from '../../assets/aspadif.jpg';

const HomePage = () => {
  const { t } = usePublicI18n();
  const toast = useRef(null);
  const navigate = useNavigate();
  const [numero, setNumero] = useState('');
  const [activeYear, setActiveYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [showPrizesDialog, setShowPrizesDialog] = useState(false);
  const [publicPrizes, setPublicPrizes] = useState([]);
  const [prizesLoading, setPrizesLoading] = useState(false);
  const [prizesError, setPrizesError] = useState('');

  // Estados para login
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  useEffect(() => {
    const cargarConfigPublica = async () => {
      try {
        const { data } = await publicConfigAPI.obtener();
        if (Number.isInteger(data?.activeYear)) {
          setActiveYear(data.activeYear);
        }
      } catch {
        // Si falla la carga, se mantiene el año actual local como fallback.
      }
    };
    cargarConfigPublica();
  }, []);

  useEffect(() => {
    if (!showPrizesDialog) return undefined;

    let active = true;
    const cargarPremios = async () => {
      setPrizesLoading(true);
      setPrizesError(false);
      try {
        const { data } = await publicPrizesAPI.listar();
        if (!Array.isArray(data?.premios)) {
          if (active) setPrizesError(true);
          return;
        }
        if (active) {
          setPublicPrizes(data.premios);
          if (Number.isInteger(data.activeYear)) {
            setActiveYear(data.activeYear);
          }
        }
      } catch {
        if (active) setPrizesError(true);
      } finally {
        if (active) setPrizesLoading(false);
      }
    };

    cargarPremios();
    return () => {
      active = false;
    };
  }, [showPrizesDialog]);

  const verificarNumero = async () => {
    if (!numero.trim()) {
      toast.current.show({
        severity: 'warn',
        summary: t('home.requiredData'),
        detail: t('home.enterNumber'),
        life: 3000
      });
      return;
    }

    setLoading(true);
    try {
      const { data } = await ticketsAPI.verificar(numero.trim());

      if (data.premiado) {
        // Navegar a página de verificación con resultado
        navigate(`/verificar/${numero.trim()}`, { state: { resultado: data } });
      } else {
        toast.current.show({
          severity: 'info',
          summary: t('home.noPrizeSummary'),
          detail: t('home.noPrizeMessage'),
          life: 5000
        });
      }
    } catch {
      toast.current.show({
        severity: 'error',
        summary: t('home.verificationError'),
        detail: t('home.verificationFailed'),
        life: 4000
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      toast.current.show({
        severity: 'warn',
        summary: t('home.incompleteData'),
        detail: t('home.usernamePasswordRequired'),
        life: 3000
      });
      return;
    }

    setLoginLoading(true);
    try {
      const response = await authAPI.login({ username: username.trim(), password });
      
      // ===== DEBUG: Ver qué devuelve el backend =====
      console.log('========== DEBUG LOGIN ==========');
      console.log('Respuesta completa:', response);
      console.log('response.data:', response.data);
      console.log('Campos en response.data:', Object.keys(response.data || {}));
      console.log('=================================');
      
      // Manejar diferentes estructuras de respuesta
      const data = response.data;
      
      // Intentar extraer el token de diferentes ubicaciones
      const token = data.token || data?.data?.token;
      const userData = {
        username: data.username || data?.data?.username || username.trim(),
        email: data.email || data?.data?.email,
        fullName: data.fullName || data?.data?.fullName
      };
      
      console.log('Token extraído:', token);
      console.log('User data extraído:', userData);
      
      if (!token) {
        console.error('❌ ERROR: No se pudo extraer el token');
        console.error('Estructura recibida:', data);
        toast.current.show({
          severity: 'error',
          summary: t('home.authError'),
          detail: t('home.missingToken'),
          life: 4000
        });
        return;
      }
      
      // Guardar sesión
      saveSession(token, userData);
      
      // Verificar que se guardó correctamente
      const savedToken = localStorage.getItem('ticketchecker.admin.token');
      console.log('✅ Token guardado en localStorage:', savedToken ? 'SÍ' : 'NO');
      console.log('Longitud del token:', savedToken?.length);

      toast.current.show({
        severity: 'success',
        summary: t('home.accessGranted'),
        detail: t('home.welcome', { name: userData.fullName || userData.username }),
        life: 2000
      });

      setTimeout(() => {
        navigate('/admin');
      }, 1000);
    } catch (error) {
      console.error('❌ Error en login:', error);
      toast.current.show({
        severity: 'error',
        summary: t('home.accessDenied'),
        detail: t('home.loginFailed'),
        life: 4000
      });
    } finally {
      setLoginLoading(false);
    }
  };

  return (
    <div className="home-page">
      <Toast ref={toast} />

      {/* Header con logo y acceso admin */}
      <div className="home-header">
        <div className="logo-container">
          <div className="logo-aspadif">
            <img src={aspadifLogo} alt="ASPADIF" className="aspadif-logo-image" />
            <h1>ASPADIF</h1>
          </div>
          <p className="tagline">{t('home.tagline')}</p>
        </div>

        <div className="home-header-actions">
          <Button
            label={t('home.adminLogin')}
            icon="pi pi-sign-in"
            outlined
            onClick={() => setShowLoginDialog(true)}
            className="admin-access-btn"
          />
          <PublicLanguageSelector />
        </div>
      </div>

      {/* Hero section con imagen de décimo */}
      <div className="hero-section">
        <div className="decimo-display">
          <img
            src={papeletaImage}
            alt={t('home.heroAlt')}
            className="decimo-image"
          />
        </div>

        <Divider />

        {/* Buscador principal */}
        <Card className="search-card">
          <div className="search-content">
            <h2>{t('home.searchTitle')}</h2>
            <p className="search-subtitle">
              {t('home.searchSubtitle')}
            </p>

            <div className="search-input-group">
              <span className="p-input-icon-left search-input-wrapper">
                <i className="pi pi-ticket" />
                <InputText
                  value={numero}
                  onChange={(e) => setNumero(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && verificarNumero()}
                  placeholder={t('home.numberPlaceholder')}
                  disabled={loading}
                  className="search-input"
                />
              </span>
              <Button
                label={t('home.checkPrize')}
                icon="pi pi-search"
                onClick={verificarNumero}
                loading={loading}
                className="search-button"
                size="large"
              />
            </div>
          </div>
        </Card>

        <div className="public-prizes-action">
          <Button
            label={t('home.prizesButton', { year: activeYear })}
            icon="pi pi-gift"
            outlined
            onClick={() => setShowPrizesDialog(true)}
          />
        </div>
      </div>

      <Dialog
        header={t('home.prizesTitle', { year: activeYear })}
        visible={showPrizesDialog}
        style={{ width: 'min(1000px, 94vw)' }}
        breakpoints={{ '960px': '95vw', '640px': '100vw' }}
        onHide={() => setShowPrizesDialog(false)}
        modal
      >
        <div className="public-prizes-dialog">
          <p className="public-prizes-intro">
            {t('home.prizesIntro')}
          </p>

          {prizesLoading && (
            <div className="public-prizes-message" role="status">
              <i className="pi pi-spin pi-spinner" aria-hidden="true" />
              {t('home.loadingPrizes')}
            </div>
          )}
          {prizesError && (
            <div className="public-prizes-message public-prizes-error" role="alert">
              <i className="pi pi-exclamation-triangle" aria-hidden="true" />
              {t('home.prizeLoadError')}
            </div>
          )}
          {!prizesLoading && !prizesError && publicPrizes.length === 0 && (
            <div className="public-prizes-message">
              {t('home.noPrizes')}
            </div>
          )}
          {!prizesLoading && !prizesError && publicPrizes.length > 0 && (
            <div className="public-prizes-grid">
              {publicPrizes.map((prize) => (
                <article className="public-prize-card" key={prize.id}>
                  <div className="public-prize-image">
                    {prize.imagenUrl ? (
                      <img
                        src={publicPrizesAPI.imagenUrl(prize.imagenUrl)}
                        alt={prize.nombre}
                        loading="lazy"
                      />
                    ) : (
                      <i className="pi pi-image" aria-label={t('home.noImage')} />
                    )}
                  </div>
                  <div className="public-prize-content">
                    <h3>{prize.nombre}</h3>
                    {prize.descripcion && <p>{prize.descripcion}</p>}
                    <div className="public-prize-statuses">
                      <span className={`public-prize-status ${prize.enviado ? 'is-sent' : 'is-not-sent'}`}>
                        <i className={`pi ${prize.enviado ? 'pi-check-circle' : 'pi-clock'}`} aria-hidden="true" />
                        {prize.enviado ? t('home.sent') : t('home.notSent')}
                      </span>
                      <span className={`public-prize-status ${prize.tieneNumero && prize.pendienteReclamar ? 'is-pending' : ''}`}>
                        <i className="pi pi-ticket" aria-hidden="true" />
                        {!prize.tieneNumero
                          ? t('home.drawingPending')
                          : prize.pendienteReclamar
                            ? t('home.claimPending')
                            : t('home.claimed')}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </Dialog>

      {/* Dialog de Login Admin */}
      <Dialog
        header={t('home.loginTitle')}
        visible={showLoginDialog}
        style={{ width: '450px' }}
        onHide={() => {
          setShowLoginDialog(false);
          setUsername('');
          setPassword('');
        }}
        modal
      >
        <div className="login-dialog-content">
          <p className="login-dialog-description">
            {t('home.loginDescription')}
          </p>

          <div className="login-form">
            <div className="field">
              <label htmlFor="username">{t('home.username')}</label>
              <InputText
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                placeholder={t('home.usernamePlaceholder')}
                autoComplete="username"
              />
            </div>

            <div className="field">
              <label htmlFor="password">{t('home.password')}</label>
              <Password
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                feedback={false}
                toggleMask
                placeholder={t('home.password')}
                autoComplete="current-password"
              />
            </div>

            <div className="login-actions">
              <Button
                label={t('home.loginButton')}
                icon="pi pi-sign-in"
                onClick={handleLogin}
                loading={loginLoading}
                className="p-button-primary"
                style={{ width: '100%' }}
              />
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default HomePage;
