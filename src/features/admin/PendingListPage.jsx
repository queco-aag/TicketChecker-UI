import { useCallback, useEffect, useRef, useState } from 'react';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { Panel } from 'primereact/panel';
import { rewardsAPI } from '../../shared/api/client';
import { mapListaNumerosPremiados } from '../../shared/api/mappers';
import ClaimsTable from './components/ClaimsTable';
import ClaimImageField from './components/ClaimImageField';

const PendingListPage = () => {
  const toast = useRef(null);
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [markingAsShipped, setMarkingAsShipped] = useState(false);

  const loadClaims = useCallback(async () => {
    setLoading(true);
    try {
      const response = await rewardsAPI.obtenerPendientes();
      const dataArray = response.data?.numerosPremiados ||
                       response.data?.pendientes ||
                       (Array.isArray(response.data) ? response.data : []);
      const pendingClaims = mapListaNumerosPremiados(dataArray)
        .filter((claim) => !claim.premio?.enviado);
      setRows(pendingClaims);
    } catch (error) {
      setRows([]);
      toast.current.show({ severity: 'error', summary: 'Error', detail: error.message, life: 4000 });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadClaims();
  }, [loadClaims]);

  const markAsShipped = async () => {
    const premioId = selectedClaim?.premio?.id;
    if (!premioId) {
      toast.current.show({
        severity: 'error',
        summary: 'No se pudo actualizar',
        detail: 'No se encontró el identificador del premio.',
        life: 4000
      });
      return;
    }

    setMarkingAsShipped(true);
    try {
      await rewardsAPI.marcarEnviado(premioId);
      toast.current.show({
        severity: 'success',
        summary: 'Premio enviado',
        detail: 'El premio se ha marcado como enviado.',
        life: 3000
      });
      setSelectedClaim(null);
      await loadClaims();
    } catch (error) {
      toast.current.show({ severity: 'error', summary: 'Error', detail: error.message, life: 4000 });
    } finally {
      setMarkingAsShipped(false);
    }
  };

  const formatDate = (date) => date ? new Date(date).toLocaleString('es-ES') : '-';
  const detail = (label, value) => (
    <div className="claim-detail-item" key={label}>
      <span className="claim-detail-label">{label}</span>
      <span className="claim-detail-value">{value || '-'}</span>
    </div>
  );

  return (
    <>
      <Toast ref={toast} />
      <ClaimsTable
        title="Premios pendientes"
        data={rows}
        loading={loading}
        onRowClick={(event) => setSelectedClaim(event.data)}
      />
      <Dialog
        header="Detalle de la reclamación"
        visible={Boolean(selectedClaim)}
        style={{ width: '720px', maxWidth: '95vw' }}
        onHide={() => !markingAsShipped && setSelectedClaim(null)}
        modal
        className="claim-detail-dialog"
      >
        {selectedClaim && (
          <div className="claim-detail-content">
            <Panel header="Datos del boleto" className="claim-detail-panel">
              <div className="claim-detail-grid">
                {detail('Número', selectedClaim.numero)}
                {detail('Año del sorteo', selectedClaim.anio)}
                {detail('Estado', selectedClaim.reclamado ? 'Reclamado' : 'Sin reclamar')}
              </div>
            </Panel>

            <Panel header="Premio" className="claim-detail-panel">
              <div className="claim-detail-grid">
                {detail('Nombre', selectedClaim.premio?.nombre)}
                {detail('Año', selectedClaim.premio?.anio)}
                {detail('Descripción', selectedClaim.premio?.descripcion)}
                <ClaimImageField
                  label="Imagen"
                  path={selectedClaim.premio?.rutaFoto || selectedClaim.premio?.urlFoto}
                />
                {detail('Estado de envío', selectedClaim.premio?.enviado ? 'Enviado' : 'Pendiente')}
              </div>
            </Panel>

            <Panel header="Datos de la persona premiada" className="claim-detail-panel">
              <div className="claim-detail-grid">
                {detail('Nombre', selectedClaim.premiado?.nombre)}
                {detail('Contacto', selectedClaim.premiado?.contacto)}
                {detail('Dirección de envío', selectedClaim.premiado?.direccionEnvio)}
                <ClaimImageField label="Comprobante" path={selectedClaim.premiado?.comprobanteUrl} />
                {detail('Fecha de reclamación', formatDate(selectedClaim.premiado?.fechaReclamacion))}
              </div>
            </Panel>

            <div className="dialog-actions">
              <Button
                label="Cerrar"
                outlined
                onClick={() => setSelectedClaim(null)}
                disabled={markingAsShipped}
              />
              <Button
                label="Marcar como enviado"
                icon="pi pi-send"
                onClick={markAsShipped}
                disabled={selectedClaim.premio?.enviado || markingAsShipped}
                loading={markingAsShipped}
              />
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
};

export default PendingListPage;
