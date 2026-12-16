import { Image } from 'primereact/image';
import { getImageUrl } from '../../../shared/utils/imageUtils';

const ClaimImageField = ({ label, path }) => {
  const imageUrl = getImageUrl(path);

  return (
    <div className="claim-detail-item">
      <span className="claim-detail-label">{label}</span>
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={label}
          preview
          imageStyle={{ maxWidth: '180px', maxHeight: '180px', objectFit: 'contain' }}
        />
      ) : (
        <span className="claim-detail-value">-</span>
      )}
    </div>
  );
};

export default ClaimImageField;
